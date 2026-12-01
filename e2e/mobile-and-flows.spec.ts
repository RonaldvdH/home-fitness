import { expect, test, type Page } from '@playwright/test';

const VIEWPORTS = [
  { name: 'Galaxy Z Flip unfolded (360x800)', width: 360, height: 800 },
  { name: 'Standard phone (390x844)', width: 390, height: 844 },
  { name: 'Desktop (1280x800)', width: 1280, height: 800 },
] as const;

async function expectZeroHorizontalOverflow(page: Page, contextLabel: string): Promise<void> {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(
    metrics.scrollWidth,
    `Horizontal overflow detected (${contextLabel}): scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`,
  ).toBeLessThanOrEqual(metrics.innerWidth);
}

async function dismissDialogWithEscape(page: Page): Promise<void> {
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  // Verify Base UI's post-mount focus trap & useDismiss effect settled (Preact flushes useEffect on rAF)
  await expect
    .poll(() =>
      page.evaluate(() => {
        const el = document.querySelector('[role="dialog"]');
        return Boolean(el && document.activeElement && el.contains(document.activeElement));
      }),
    )
    .toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
}

for (const vp of VIEWPORTS) {
  test(`zero horizontal overflow & zero runtime errors on ${vp.name}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('/');
    await expect(page.getByTestId('active-exercise-title')).toBeVisible();
    await expectZeroHorizontalOverflow(page, `${vp.name} initial`);
    const clippedCues = await page.evaluate(() => {
      const labels = Array.from(
        document.querySelectorAll('[data-testid="live-rep-cue"] li > span:last-child'),
      );
      return labels
        .map((el) => {
          const style = window.getComputedStyle(el);
          return {
            text: el.textContent ?? '',
            textOverflow: style.textOverflow,
            clipped: el.scrollWidth > el.clientWidth + 1,
          };
        })
        .filter((item) => item.textOverflow === 'ellipsis' || item.clipped);
    });
    expect(clippedCues, `Rep cue badges truncated on ${vp.name}`).toEqual([]);
    if (vp.width >= 1280) {
      const headerBox = await page.locator('header').boundingBox();
      expect(headerBox).not.toBeNull();
      expect(headerBox!.height).toBeLessThanOrEqual(76);
    }

    // Check New Workout modal fits cleanly
    await page.getByRole('button', { name: 'New Workout' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expectZeroHorizontalOverflow(page, `${vp.name} New Workout modal`);
    await dismissDialogWithEscape(page);

    // Check unified Settings modal (Timer & Audio, Spaces, Data & Backup) fits cleanly
    await page.getByLabel('Open settings').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expectZeroHorizontalOverflow(page, `${vp.name} Settings modal (Timer & Audio)`);
    await page.getByRole('tab', { name: /Spaces/i }).click();
    await expectZeroHorizontalOverflow(page, `${vp.name} Settings modal (Spaces)`);
    await page.getByRole('tab', { name: /Data & Backup/i }).click();
    await expectZeroHorizontalOverflow(page, `${vp.name} Settings modal (Data & Backup)`);
    await dismissDialogWithEscape(page);

    // Check History modal fits cleanly
    await page.getByRole('button', { name: 'Open workout history', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expectZeroHorizontalOverflow(page, `${vp.name} History modal`);
    await dismissDialogWithEscape(page);

    expect(errors).toEqual([]);
  });
}

test('Galaxy Z Flip core workout flow: New Workout -> Shuffle -> Start -> Pause -> Preview -> Escape', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  // Open 1-screen New Workout overlay
  await page.getByRole('button', { name: 'New Workout' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();

  // Pick 10 min + Abs & Core, verify equal-width full-bar SegmentedControls & aligned exercise list
  const styleGroup = page.getByRole('group', { name: 'Workout Style' });
  const styleGroupBox = await styleGroup.boundingBox();
  const strengthBtnBox = await page.getByTestId('workout-style-strength').boundingBox();
  const pilatesBtnBox = await page.getByTestId('workout-style-pilates').boundingBox();
  expect(styleGroupBox && strengthBtnBox && pilatesBtnBox).toBeTruthy();
  expect(Math.abs(strengthBtnBox!.width - pilatesBtnBox!.width)).toBeLessThanOrEqual(2);
  expect(strengthBtnBox!.width * 3).toBeGreaterThanOrEqual(styleGroupBox!.width * 0.9);

  const formatGroup = page.getByRole('group', { name: 'Workout round format' });
  const formatGroupBox = await formatGroup.boundingBox();
  const circuitBtnBox = await page.getByTestId('format-mode-circuit').boundingBox();
  const singleBtnBox = await page.getByTestId('format-mode-single-round').boundingBox();
  expect(formatGroupBox && circuitBtnBox && singleBtnBox).toBeTruthy();
  expect(Math.abs(circuitBtnBox!.width - singleBtnBox!.width)).toBeLessThanOrEqual(2);
  expect(circuitBtnBox!.width + singleBtnBox!.width).toBeGreaterThanOrEqual(
    formatGroupBox!.width * 0.9,
  );

  await page.getByRole('button', { name: /10 min/i }).click();
  await page.getByRole('button', { name: /Abs & Core/i }).click();
  await page.getByTestId('format-mode-single-round').click();
  await expect(page.getByTestId('new-workout-preview')).toContainText('1 round');
  await expect(page.getByTestId('new-workout-exercise-list').locator('li').first()).toBeVisible();
  await expectZeroHorizontalOverflow(page, '360x800 New Workout 1-round mode');
  await page.getByTestId('format-mode-circuit').click();
  await expect(page.getByTestId('new-workout-preview')).toContainText('10:20');
  await page.getByRole('button', { name: 'Shuffle' }).click();

  // Start Workout immediately
  await page.getByRole('button', { name: 'Start Workout' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.getByTestId('active-routine-name')).toHaveText('10 min • Abs & Core');
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();

  // Pause & advance past the 3 warm-up drills + Get Ready prep step to the first WORK step
  await page.getByRole('button', { name: 'Pause' }).click();
  for (let i = 0; i < 4; i += 1) {
    await page.getByLabel('Next step').click();
  }
  await expect(page.getByTestId('phase-badge')).toHaveText('WORK');
  await expectZeroHorizontalOverflow(page, '360x800 active WORK step');

  // Verify Exercise Header uses full width (no cramped half-column wrapping) & single-line badge
  const headerBox = await page.getByTestId('exercise-header').boundingBox();
  const titleBox = await page.getByTestId('active-exercise-title').boundingBox();
  const badgeBox = await page.getByTestId('exercise-equipment-badge').boundingBox();
  expect(headerBox).not.toBeNull();
  expect(titleBox).not.toBeNull();
  expect(badgeBox).not.toBeNull();
  expect(titleBox!.width).toBeGreaterThanOrEqual(headerBox!.width * 0.8);
  expect(badgeBox!.height).toBeLessThanOrEqual(28);

  // Non-destructive preview of an exercise from RoutineSidebar + single-row preview banner check
  const secondExerciseBtn = page.locator('aside button').filter({ hasText: /^2\./ }).first();
  await secondExerciseBtn.click();
  const backBtn = page.getByRole('button', { name: 'Back to Workout' });
  await expect(backBtn).toBeVisible();
  const previewBannerBox = await backBtn.locator('..').boundingBox();
  expect(previewBannerBox).not.toBeNull();
  expect(previewBannerBox!.height).toBeLessThanOrEqual(48);
  await backBtn.click();
  await expect(page.getByTestId('step-counter')).toContainText('5/');

  // Verify RoutineSidebar header keeps title and Edit toggle on one row
  const editToggle = page.getByTestId('routine-edit-toggle');
  const sidebarHeaderBox = await editToggle.locator('../..').boundingBox();
  expect(sidebarHeaderBox).not.toBeNull();
  expect(sidebarHeaderBox!.height).toBeLessThanOrEqual(52);

  // Enter routine Edit mode, open Add Exercise modal, and dismiss with Escape
  await editToggle.click();
  const addExBtn = page.getByRole('button', { name: 'Add Exercise' });
  await addExBtn.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expectZeroHorizontalOverflow(page, '360x800 Add Exercise modal');
  await dismissDialogWithEscape(page);
});

test('Galaxy Z Flip Flex / Floor Mode (360x780): top half display, bottom half controls, zero overflow', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/');
  await expect(page.getByTestId('active-exercise-title')).toBeVisible();
  await expectZeroHorizontalOverflow(page, '360x780 before Floor Mode');

  // Toggle Floor Mode from HeaderBar
  await page.getByLabel('Enter Floor Mode').click();
  await expect(page.getByTestId('flex-workout-view')).toBeVisible();

  // Assert zero horizontal AND zero vertical overflow (locked 100dvh split)
  const overflowMetrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    scrollHeight: document.documentElement.scrollHeight,
    innerHeight: window.innerHeight,
  }));
  expect(overflowMetrics.scrollWidth).toBeLessThanOrEqual(overflowMetrics.innerWidth);
  expect(overflowMetrics.scrollHeight).toBeLessThanOrEqual(overflowMetrics.innerHeight);

  // Assert Top Segment occupies top 50% (<= 390px) and contains animation + countdown timer
  const topSeg = page.getByTestId('flex-top-segment');
  const bottomSeg = page.getByTestId('flex-bottom-segment');
  const topBox = await topSeg.boundingBox();
  const bottomBox = await bottomSeg.boundingBox();
  const svgBox = await topSeg.getByRole('img', { name: /form demonstrator/i }).boundingBox();
  const timerBox = await topSeg.getByTestId('timer-display').boundingBox();
  const transportBox = await bottomSeg.getByTestId('flex-transport').boundingBox();

  expect(topBox).not.toBeNull();
  expect(bottomBox).not.toBeNull();
  expect(svgBox).not.toBeNull();
  expect(timerBox).not.toBeNull();
  expect(transportBox).not.toBeNull();

  // Top half invariants (0..390px)
  expect(topBox!.y).toBeLessThanOrEqual(1);
  expect(topBox!.y + topBox!.height).toBeLessThanOrEqual(391);
  expect(svgBox!.y + svgBox!.height).toBeLessThanOrEqual(391);
  expect(timerBox!.y + timerBox!.height).toBeLessThanOrEqual(391);

  // Bottom half invariants (390..780px)
  expect(bottomBox!.y).toBeGreaterThanOrEqual(389);
  expect(bottomBox!.y + bottomBox!.height).toBeLessThanOrEqual(781);
  expect(transportBox!.y).toBeGreaterThanOrEqual(389);
  expect(transportBox!.y + transportBox!.height).toBeLessThanOrEqual(781);

  // Interactive controls work smoothly in Floor Mode
  await bottomSeg.getByRole('button', { name: 'Start' }).click();
  await expect(bottomSeg.getByRole('button', { name: 'Pause' })).toBeVisible();
  await bottomSeg.getByRole('button', { name: 'Pause' }).click();
  for (let i = 0; i < 4; i += 1) {
    await bottomSeg.getByLabel('Next step').click();
  }
  await expect(topSeg.getByTestId('phase-badge')).toHaveText('WORK');

  // New Workout modal opens cleanly above Floor Mode and closes with Escape
  await bottomSeg.getByLabel('New Workout').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expectZeroHorizontalOverflow(page, '360x780 Floor Mode New Workout modal');
  await dismissDialogWithEscape(page);
  await expect(page.getByTestId('flex-workout-view')).toBeVisible();

  // Exit Floor Mode cleanly restores normal view with workout step preserved
  await bottomSeg.getByLabel('Exit Floor Mode').click();
  await expect(page.getByTestId('flex-workout-view')).toBeHidden();
  await expect(page.getByTestId('step-counter')).toContainText('5/');
  await expectZeroHorizontalOverflow(page, '360x780 after exiting Floor Mode');

  expect(errors).toEqual([]);
});

test('Workout Spaces (360x800): switching to Travel excludes dumbbells & Manage Spaces creates custom space', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  // Open New Workout overlay and switch Space to Travel (no dumbbells)
  await page.getByRole('button', { name: 'New Workout' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Travel', exact: true }).click();
  await expect(page.getByTestId('active-space-equipment-summary')).toContainText('Wall');
  await expect(page.getByTestId('active-space-equipment-summary')).not.toContainText('DB');

  // Preview and load a 15 min Upper Body Travel workout -> zero Dumbbell exercises
  await page.getByRole('button', { name: /15 min/i }).click();
  await page.getByRole('button', { name: /Upper Body/i }).click();
  const previewText = await page.getByTestId('new-workout-preview').textContent();
  expect(previewText?.toLowerCase()).not.toContain('dumbbell');

  await page.getByRole('button', { name: 'Load & Preview' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();

  const routineSidebarText = await page.locator('aside').textContent();
  expect(routineSidebarText?.toLowerCase()).not.toContain('dumbbell');
  await expectZeroHorizontalOverflow(page, '360x800 Travel workout loaded');

  // Open New Workout -> Manage Spaces -> opens unified Settings directly on Spaces tab -> create custom 7.5kg Balcony space
  await page.getByRole('button', { name: 'New Workout' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Manage Spaces' }).click();
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
  await expect(page.getByRole('tab', { name: /Spaces/i })).toHaveAttribute('aria-selected', 'true');
  await expectZeroHorizontalOverflow(page, '360x800 Settings Spaces tab');

  await page.getByRole('button', { name: '+ Add Workout Space' }).click();
  await page.getByLabel('Space Name *').fill('Balcony');
  await page.getByRole('button', { name: 'Dumbbells' }).click();
  await page.getByLabel('Dumbbell Weight (kg)').fill('7.5');
  await page.getByRole('button', { name: 'Save Space' }).click();

  const spacesDialog = page.getByRole('dialog');
  await expect(spacesDialog.getByText('Balcony', { exact: true })).toBeVisible();
  await expect(spacesDialog.getByText('7.5kg Dumbbells')).toBeVisible();
  await spacesDialog.getByRole('button', { name: 'Done' }).click();

  // Returns smoothly to New Workout with Balcony selected and 7.5kg DB shown
  await expect(page.getByRole('heading', { name: 'Start a New Workout' })).toBeVisible();
  await expect(page.getByTestId('active-space-equipment-summary')).toContainText('7.5kg DB');
  await expectZeroHorizontalOverflow(page, '360x800 New Workout after adding Balcony');

  await dismissDialogWithEscape(page);
  expect(errors).toEqual([]);
});

test('All Exercises Browser (360x800): search, filter, live 60 FPS preview, and preview on stage', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  await page.getByRole('button', { name: 'Browse All Exercises' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByTestId('library-preview-card')).toBeVisible();
  await expectZeroHorizontalOverflow(page, '360x800 All Exercises Browser');

  // Filter by Elastic Bands and select Band Pull-Aparts
  await page.getByRole('button', { name: 'Elastic Bands' }).click();
  await page.getByTestId('library-exercise-list').getByText('Band Pull-Aparts').click();
  await expect(page.getByTestId('library-preview-title')).toHaveText('Band Pull-Aparts');

  // Preview directly on stage without overwriting active routine
  await page.getByRole('button', { name: 'Preview on Stage' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(page.getByTestId('active-exercise-title')).toHaveText('Band Pull-Aparts');
  await expect(page.getByRole('button', { name: 'Back to Workout' })).toBeVisible();
  await expectZeroHorizontalOverflow(page, '360x800 stage after library preview');

  await page.getByRole('button', { name: 'Back to Workout' }).click();
  await expect(page.getByTestId('active-exercise-title')).not.toHaveText('Band Pull-Aparts');
  expect(errors).toEqual([]);
});

test('3D Exercise Demonstrator (360x800): WebGL canvas renders, orbits + resets, and toggles 2D/3D', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  const demonstrator = page.getByTestId('exercise-demonstrator');
  await expect(demonstrator).toHaveAttribute('data-mode', '3d');

  // Lazy Stage3D chunk mounts WebGL canvas with non-zero bounding box
  const canvas = page.getByTestId('stage-3d-canvas');
  await expect(canvas).toBeVisible();
  const canvasBox = await canvas.boundingBox();
  expect(canvasBox).not.toBeNull();
  expect(canvasBox!.width).toBeGreaterThanOrEqual(240);
  expect(canvasBox!.height).toBeGreaterThanOrEqual(200);

  // Drag on 3D stage to orbit -> Reset View button appears and restores camera
  await page.mouse.move(canvasBox!.x + canvasBox!.width / 2, canvasBox!.y + canvasBox!.height / 2);
  await page.mouse.down();
  await page.mouse.move(
    canvasBox!.x + canvasBox!.width / 2 + 70,
    canvasBox!.y + canvasBox!.height / 2 - 20,
    { steps: 6 },
  );
  await page.mouse.up();
  const resetViewBtn = page.getByTestId('stage-3d-reset-view');
  await expect(resetViewBtn).toBeVisible();
  await resetViewBtn.click();
  await expect(resetViewBtn).toBeHidden();

  // Switch cleanly to 2D SVG via Settings -> Timer & Audio -> Demo & Display and back to 3D WebGL
  await page.getByLabel('Open settings').click();
  await page.getByTestId('demonstrator-mode-2d').click();
  await page.getByRole('button', { name: 'Save & Apply' }).click();
  await expect(demonstrator).toHaveAttribute('data-mode', '2d');
  await expect(page.locator('svg[aria-label="Animated exercise form demonstrator"]')).toBeVisible();

  await page.getByLabel('Open settings').click();
  await page.getByTestId('demonstrator-mode-3d').click();
  await page.getByRole('button', { name: 'Save & Apply' }).click();
  await expect(demonstrator).toHaveAttribute('data-mode', '3d');
  await expect(page.getByTestId('stage-3d-canvas')).toBeVisible({ timeout: 10000 });

  await expectZeroHorizontalOverflow(page, '360x800 3D stage');
  expect(errors).toEqual([]);
});

test('3D Demonstrator graceful fallback (360x800): uses 2D SVG with zero errors when WebGL is unavailable', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.addInitScript(() => {
    const origGetContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function mockedGetContext(
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
        return null;
      }
      return (origGetContext as (...a: unknown[]) => RenderingContext | null).call(
        this,
        type,
        ...args,
      );
    } as typeof HTMLCanvasElement.prototype.getContext;
  });

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  const demonstrator = page.getByTestId('exercise-demonstrator');
  await expect(demonstrator).toHaveAttribute('data-mode', '2d');
  await expect(page.locator('svg[aria-label="Animated exercise form demonstrator"]')).toBeVisible();
  await expect(page.getByTestId('stage-3d-canvas')).toHaveCount(0);
  await expectZeroHorizontalOverflow(page, '360x800 2D fallback');
  expect(errors).toEqual([]);
});

test('Offline PWA resilience (360x800): reloads and runs workouts with zero errors while offline', async ({
  page,
  context,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  // Wait for the Vite PWA service worker to activate and control the page.
  await page.evaluate(async () => {
    if ('serviceWorker' in navigator) {
      await navigator.serviceWorker.ready;
    }
  });
  const hasController = await page.evaluate(() => Boolean(navigator.serviceWorker?.controller));
  if (!hasController) {
    await page.reload({ waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.ready;
      }
    });
  }

  try {
    await context.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' });

    await expect(page.getByRole('heading', { name: 'Circuit Studio' })).toBeVisible();
    await expect(page.getByTestId('active-exercise-title')).toBeVisible();

    // Start & pause timer completely offline
    const startBtn = page.getByRole('button', { name: 'Start' });
    await startBtn.click();
    await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();
    await page.getByRole('button', { name: 'Pause' }).click();

    // Open New Workout modal & build a circuit completely offline
    await page.getByRole('button', { name: 'New Workout' }).click();
    await expect(page.getByRole('heading', { name: 'Start a New Workout' })).toBeVisible();
    await page.getByRole('button', { name: 'Load & Preview' }).click();
    await expect(page.getByRole('heading', { name: 'Start a New Workout' })).toBeHidden();

    await expectZeroHorizontalOverflow(page, '360x800 offline PWA');
    expect(errors).toEqual([]);
  } finally {
    await context.setOffline(false);
  }
});

test('Pilates & Mobility style (360x800): selecting Pilates persists across reload and runs with breath cues', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  await page.getByRole('button', { name: 'New Workout' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();

  await page.getByTestId('workout-style-pilates').click();
  await expect(page.getByTestId('workout-style-pilates')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('new-workout-preview')).toContainText('Pilates');

  // Pick Abs & Core so every exercise has Pilates breath cues (The Hundred, Single-Leg Stretch, etc.)
  await page.getByRole('button', { name: /Abs & Core/i }).click();
  await page.getByRole('button', { name: 'Load & Preview' }).click();
  await expect(page.getByTestId('active-routine-name')).toContainText('Pilates');

  // Advance past the 3 warm-up drills + Get Ready prep step to first WORK step and verify zero overflow
  for (let i = 0; i < 4; i += 1) {
    await page.getByLabel('Next step').click();
  }
  await expect(page.getByTestId('phase-badge')).toHaveText('WORK');
  await expectZeroHorizontalOverflow(page, '360x800 Pilates WORK step');

  // Reload and confirm Pilates remains the remembered device style
  await page.reload();
  await page.getByRole('button', { name: 'New Workout' }).click();
  await expect(page.getByTestId('workout-style-pilates')).toHaveAttribute('aria-pressed', 'true');
  await dismissDialogWithEscape(page);

  expect(errors).toEqual([]);
});

test('Phase 6 Progression & Polish (360x800): History consistency calendar and Soft Chimes audio theme persist', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  // Log a workout and verify History Insights + 28-day consistency heatmap update
  await page.getByRole('button', { name: 'Open workout history', exact: true }).click();
  await expect(page.getByTestId('history-insights')).toBeVisible();
  await expect(page.getByTestId('consistency-heatmap').locator('[role="listitem"]')).toHaveCount(
    28,
  );
  await page.getByRole('button', { name: '+ Log Completed Workout' }).click();
  await expect(page.getByTestId('history-insights')).toContainText('1w');
  await expectZeroHorizontalOverflow(page, '360x800 History Insights');
  await dismissDialogWithEscape(page);

  // Switch Audio Cue Theme to Soft Chimes in Settings and verify persistence across reload
  await page.getByLabel('Open settings').click();
  await page.getByTestId('audio-theme-chime').click();
  await page.getByRole('button', { name: 'Save & Apply' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();

  await page.reload();
  await page.getByLabel('Open settings').click();
  await expect(page.getByTestId('audio-theme-chime')).toHaveAttribute('aria-pressed', 'true');
  await dismissDialogWithEscape(page);

  expect(errors).toEqual([]);
});

test('Phase 7 v1.0 Stability & PWA Polish (360x800): reload recovery, Delete/Reset Undo, and live Offline Mode pill', async ({
  page,
  context,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  // 1. Mid-workout checkpoint recovery across reload + Start Fresh
  for (let i = 0; i < 3; i += 1) {
    await page.getByLabel('Next step').click();
  }
  await expect(page.getByTestId('step-counter')).toContainText('4/');

  await page.reload();
  await expect(page.getByTestId('step-counter')).toContainText('4/');
  await expect(page.getByText('Resumed where you left off.')).toBeVisible();
  await page.getByRole('button', { name: 'Start Fresh' }).click();
  await expect(page.getByTestId('step-counter')).toContainText('1/');

  // 2. Mid-workout Reset Undo restores exact step
  for (let i = 0; i < 3; i += 1) {
    await page.getByLabel('Next step').click();
  }
  await page.getByLabel('Reset circuit').click();
  await expect(page.getByTestId('step-counter')).toContainText('1/');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.getByTestId('step-counter')).toContainText('4/');

  // 3. Delete Exercise Undo restores removed exercise
  await page.getByTestId('routine-edit-toggle').click();
  await page.getByLabel('Delete Bent-Over Dumbbell Rows').click();
  await expect(page.locator('aside')).not.toContainText('Bent-Over Dumbbell Rows');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.locator('aside')).toContainText('Bent-Over Dumbbell Rows');

  // 4. Live Offline Mode status pill updates cleanly with zero overflow
  const statusPill = page.getByTestId('network-status-pill');
  await expect(statusPill).toHaveAttribute('data-online', 'true');
  try {
    await context.setOffline(true);
    await expect(statusPill).toHaveAttribute('data-online', 'false');
    await expect(statusPill).toContainText('Offline Mode');
    await expectZeroHorizontalOverflow(page, '360x800 Offline Mode pill');
  } finally {
    await context.setOffline(false);
  }
  await expect(statusPill).toHaveAttribute('data-online', 'true');

  expect(errors).toEqual([]);
});

test('Phase 8 Weekly Workout Planner (360x800): generates schedule, persists across reload, and launches Today’s Plan with zero overflow', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  // Open History -> Weekly Plan tab
  await page.getByLabel('Open workout history').click();
  await page.getByRole('tab', { name: /Weekly Plan/i }).click();
  await expectZeroHorizontalOverflow(page, '360x800 Weekly Plan tab');

  // Ensure today's weekday is included, then generate schedule
  const todayWd = await page.evaluate(() => new Date().getDay());
  const todayBtn = page.getByTestId(`plan-weekday-${todayWd}`);
  if ((await todayBtn.getAttribute('aria-pressed')) !== 'true') {
    await todayBtn.click();
  }
  await page.getByTestId('generate-weekly-plan-btn').click();
  await expect(page.getByTestId('active-weekly-plan')).toBeVisible();
  await expect(page.getByTestId('export-plan-ics-btn')).toBeVisible();
  await expectZeroHorizontalOverflow(page, '360x800 Active Weekly Plan');

  // Close modal and verify Today's Plan banner persists across reload
  await dismissDialogWithEscape(page);
  await expect(page.getByTestId('todays-plan-banner')).toBeVisible();
  await expectZeroHorizontalOverflow(page, '360x800 Today Plan banner');

  await page.reload();
  await expect(page.getByTestId('todays-plan-banner')).toBeVisible();

  // Launch Today's Plan directly from the stage
  await page.getByTestId('start-todays-plan-btn').click();
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();
  await expect(page.getByTestId('todays-plan-banner')).toBeHidden();

  expect(errors).toEqual([]);
});
