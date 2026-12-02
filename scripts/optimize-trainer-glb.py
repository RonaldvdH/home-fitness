#!/usr/bin/env python3
"""
Inspect, clean, normalize, and optimize an uploaded rigged humanoid GLB
into Home Fitness Studio's production `public/models/trainer-male.glb`.

- Strips bundled animation clips so the model loads in its clean bind/rest pose.
- Prints exact bone names, hierarchy, rest positions, triangle count, and texture sizes.
- Exports WebP-encoded PBR GLB (max 2048px textures) for fast offline PWA caching.
- Optionally renders 4 dark-studio preview PNGs for visual verification.
"""

import argparse
import os
import sys

import bpy
from mathutils import Vector


def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    p = argparse.ArgumentParser()
    p.add_argument("--input", required=True)
    p.add_argument("--out", default="public/models/trainer-male.glb")
    p.add_argument("--render-dir", default="")
    p.add_argument("--max-tex", type=int, default=2048)
    p.add_argument("--webp-quality", type=int, default=84)
    return p.parse_args(argv)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def clean_armpit_weights():
    """Remove stray LeftArm/RightArm weights from torso/ribcage vertices so overhead lifts stay clean."""
    mesh_obj = next((o for o in bpy.data.objects if o.type == "MESH"), None)
    if not mesh_obj:
        return
    vgs = mesh_obj.vertex_groups
    spine2_vg = vgs.get("mixamorig:Spine2") or vgs.get("mixamorig:Spine1")
    arm_vgs = [
        vgs.get(name)
        for name in (
            "mixamorig:LeftArm",
            "mixamorig:RightArm",
            "mixamorig:LeftForeArm",
            "mixamorig:RightForeArm",
        )
        if vgs.get(name) is not None
    ]
    if not spine2_vg or not arm_vgs:
        return

    arm_indices = {vg.index for vg in arm_vgs}
    cleaned = 0
    for v in mesh_obj.data.vertices:
        wx, _, wz = (mesh_obj.matrix_world @ v.co)
        # Vertices clearly on the torso/ribcage below the armpit crease (|x| < 0.165, z < 1.24)
        if abs(wx) < 0.165 and wz < 1.24:
            removed_weight = 0.0
            for g in list(v.groups):
                if g.group in arm_indices and g.weight > 0.0:
                    removed_weight += g.weight
                    mesh_obj.vertex_groups[g.group].remove([v.index])
            if removed_weight > 0.0:
                spine2_vg.add([v.index], removed_weight, "ADD")
                cleaned += 1
    print(f"Cleaned stray arm weights on {cleaned} torso/ribcage vertices")


def strip_animations_and_reset_pose():
    for action in list(bpy.data.actions):
        bpy.data.actions.remove(action)

    # Remove unused Meshy helper meshes (e.g. Icosphere)
    for obj in list(bpy.data.objects):
        if obj.type == "MESH" and obj.name.lower().startswith("icosphere"):
            bpy.data.objects.remove(obj, do_unlink=True)

    for obj in bpy.data.objects:
        if obj.animation_data:
            obj.animation_data_clear()
        if obj.type == "ARMATURE" and obj.pose:
            for pb in obj.pose.bones:
                pb.location = (0.0, 0.0, 0.0)
                pb.rotation_quaternion = (1.0, 0.0, 0.0, 0.0)
                pb.rotation_euler = (0.0, 0.0, 0.0)
                pb.scale = (1.0, 1.0, 1.0)
    bpy.context.view_layer.update()
    clean_armpit_weights()


def inspect_scene():
    armatures = [o for o in bpy.data.objects if o.type == "ARMATURE"]
    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    total_verts = sum(len(m.data.vertices) for m in meshes)
    total_tris = sum(sum(max(1, len(p.vertices) - 2) for p in m.data.polygons) for m in meshes)

    # Compute world-space bounding box across meshes
    min_co = Vector((1e9, 1e9, 1e9))
    max_co = Vector((-1e9, -1e9, -1e9))
    for m in meshes:
        for corner in m.bound_box:
            wc = m.matrix_world @ Vector(corner)
            min_co.x = min(min_co.x, wc.x)
            min_co.y = min(min_co.y, wc.y)
            min_co.z = min(min_co.z, wc.z)
            max_co.x = max(max_co.x, wc.x)
            max_co.y = max(max_co.y, wc.y)
            max_co.z = max(max_co.z, wc.z)

    dims = max_co - min_co
    print(f"Meshes: {[m.name for m in meshes]}")
    print(f"Total vertices: {total_verts}, triangles: {total_tris}")
    print(f"World bbox min={tuple(round(v, 4) for v in min_co)}, max={tuple(round(v, 4) for v in max_co)}")
    print(f"Dimensions (W x D x H): {dims.x:.3f} x {dims.y:.3f} x {dims.z:.3f} m")

    print("Images:")
    for img in bpy.data.images:
        print(f"  - {img.name}: {img.size[0]}x{img.size[1]} ({img.file_format})")

    for arm in armatures:
        print(f"Armature '{arm.name}' ({len(arm.data.bones)} bones), scale={tuple(round(v, 4) for v in arm.scale)}:")
    return min_co, max_co, dims


def downscale_images(max_dim: int):
    for img in bpy.data.images:
        w, h = img.size[0], img.size[1]
        if w == 0 or h == 0:
            continue
        if max(w, h) > max_dim:
            scale = max_dim / float(max(w, h))
            img.scale(max(1, int(w * scale)), max(1, int(h * scale)))
            img.pack()


def export_glb(out_path: str, webp_quality: int):
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.export_scene.gltf(
        filepath=os.path.abspath(out_path),
        export_format="GLB",
        use_selection=True,
        export_apply=False,
        export_skins=True,
        export_all_influences=False,
        export_animations=False,
        export_materials="EXPORT",
        export_image_format="WEBP",
        export_image_quality=webp_quality,
    )


def render_previews(render_dir: str, min_co: Vector, max_co: Vector):
    os.makedirs(render_dir, exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 640
    scene.render.resolution_y = 840
    scene.render.image_settings.file_format = "PNG"

    cx = (min_co.x + max_co.x) * 0.5
    cy = (min_co.y + max_co.y) * 0.5
    h = max(0.5, max_co.z - min_co.z)
    mid_z = min_co.z + h * 0.52
    face_z = min_co.z + h * 0.87

    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (0.015, 0.024, 0.042, 1.0)
        bg.inputs[1].default_value = 0.65

    bpy.ops.mesh.primitive_plane_add(size=6.0, location=(cx, cy, min_co.z))
    floor = bpy.context.active_object
    fmat = bpy.data.materials.new("FloorMat")
    fmat.use_nodes = True
    fbsdf = fmat.node_tree.nodes.get("Principled BSDF")
    if fbsdf:
        fbsdf.inputs["Base Color"].default_value = (0.025, 0.04, 0.065, 1.0)
        fbsdf.inputs["Roughness"].default_value = 0.78
    floor.data.materials.append(fmat)

    def add_light(name, loc, energy, color, size=1.5):
        ldata = bpy.data.lights.new(name=name, type="AREA")
        ldata.energy = energy
        ldata.color = color
        ldata.size = size
        lobj = bpy.data.objects.new(name=name, object_data=ldata)
        scene.collection.objects.link(lobj)
        lobj.location = loc
        direction = Vector((cx, cy, mid_z)) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()

    add_light("KeyLight", (cx + 1.8 * h / 1.8, cy - 2.1 * h / 1.8, min_co.z + 1.4 * h), 280, (1.0, 0.96, 0.92), 1.5)
    add_light("FillLight", (cx - 2.1 * h / 1.8, cy - 1.8 * h / 1.8, min_co.z + 0.8 * h), 90, (0.76, 0.86, 1.0), 2.2)
    add_light("RimLight", (cx - 1.4 * h / 1.8, cy + 2.0 * h / 1.8, min_co.z + 1.2 * h), 170, (0.25, 0.95, 0.72), 1.4)

    cam_data = bpy.data.cameras.new("PreviewCam")
    cam_obj = bpy.data.objects.new("PreviewCam", cam_data)
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj

    d = h * 1.75
    views = [
        ("meshy_preview_front.png", (cx, cy - d, mid_z), (cx, cy, mid_z), 50),
        ("meshy_preview_three_quarter.png", (cx + d * 0.52, cy - d * 0.85, mid_z + h * 0.04), (cx, cy, mid_z), 50),
        ("meshy_preview_side.png", (cx + d, cy - d * 0.08, mid_z), (cx, cy, mid_z), 50),
        ("meshy_preview_face.png", (cx + h * 0.14, cy - h * 0.58, face_z + h * 0.02), (cx, cy, face_z), 75),
    ]

    for fname, loc, target, lens in views:
        cam_data.lens = lens
        cam_obj.location = loc
        direction = Vector(target) - Vector(loc)
        cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        scene.render.filepath = os.path.join(render_dir, fname)
        bpy.ops.render.render(write_still=True)


def main():
    args = parse_args()
    clear_scene()
    bpy.ops.import_scene.gltf(filepath=os.path.abspath(args.input))
    strip_animations_and_reset_pose()
    min_co, max_co, _ = inspect_scene()
    downscale_images(args.max_tex)
    export_glb(args.out, args.webp_quality)
    size_mb = os.path.getsize(args.out) / (1024 * 1024)
    print(f"Exported optimized {args.out} ({size_mb:.2f} MB)")

    if args.render_dir:
        render_previews(args.render_dir, min_co, max_co)
        print(f"Rendered previews to {args.render_dir}")


if __name__ == "__main__":
    main()
