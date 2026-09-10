const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function initializeAnimatedModel(viewer) {
  const actionButton = viewer.querySelector('.hero-mech-action');
  const idleAnimation = viewer.dataset.idleAnimation || 'idle';
  const actionAnimation = viewer.dataset.actionAnimation || 'boxing_combo';
  const actionLabel = viewer.dataset.actionLabel || 'Play animation';
  const busyLabel = viewer.dataset.busyLabel || actionLabel;
  const prefersReducedMotion = window.matchMedia?.(REDUCED_MOTION_QUERY).matches;
  let actionIsPlaying = false;
  let autoRotateWasEnabled = viewer.autoRotate;
  let completionFrame = null;
  let completionTimer = null;

  if (prefersReducedMotion) viewer.autoRotate = false;

  const setButtonState = (isBusy) => {
    if (!actionButton) return;
    actionButton.disabled = isBusy;
    actionButton.textContent = isBusy ? busyLabel : actionLabel;
  };

  const playAnimation = async (name, repetitions) => {
    viewer.animationName = name;

    // model-viewer 4.3.1 applies an animation-name change asynchronously.
    // Wait before supplying a one-shot repetition count so it is not reset.
    await viewer.updateComplete;
    viewer.currentTime = 0;

    if (repetitions == null) {
      viewer.play();
    } else {
      viewer.play({ repetitions });
    }
  };

  const clearCompletionWatch = () => {
    if (completionFrame != null) window.cancelAnimationFrame(completionFrame);
    if (completionTimer != null) window.clearTimeout(completionTimer);
    completionFrame = null;
    completionTimer = null;
  };

  const restoreIdle = async () => {
    clearCompletionWatch();
    actionIsPlaying = false;

    try {
      viewer.autoRotate = autoRotateWasEnabled;
      viewer.animationName = idleAnimation;
      await viewer.updateComplete;
      viewer.currentTime = 0;

      if (prefersReducedMotion) {
        viewer.pause();
      } else {
        viewer.play();
      }
    } finally {
      setButtonState(false);
    }
  };

  const finishAction = () => {
    if (actionIsPlaying) void restoreIdle();
  };

  const watchActionCompletion = () => {
    if (!actionIsPlaying) return;

    const duration = viewer.duration;
    if (Number.isFinite(duration) && duration > 0 && viewer.currentTime >= duration - 0.05) {
      finishAction();
      return;
    }

    completionFrame = window.requestAnimationFrame(watchActionCompletion);
  };

  const startCompletionWatch = () => {
    clearCompletionWatch();
    completionFrame = window.requestAnimationFrame(watchActionCompletion);

    // model-viewer 4.3.1 can lose its `finished` event after loading a model.
    // This timeout guarantees that the controls never remain locked.
    const duration = Number.isFinite(viewer.duration) ? viewer.duration : 7;
    completionTimer = window.setTimeout(finishAction, duration * 1000 + 1200);
  };

  const playAction = async () => {
    if (actionIsPlaying || !viewer.availableAnimations.includes(actionAnimation)) return;

    actionIsPlaying = true;
    autoRotateWasEnabled = viewer.autoRotate;
    viewer.autoRotate = false;
    setButtonState(true);

    try {
      await playAnimation(actionAnimation, 1);
      startCompletionWatch();
    } catch (error) {
      console.error('Unable to play the hero model animation.', error);
      await restoreIdle();
    }
  };

  const handleLoad = () => {
    const animations = viewer.availableAnimations;
    const hasIdle = animations.includes(idleAnimation);
    const hasAction = animations.includes(actionAnimation);

    if (actionButton) {
      actionButton.hidden = !hasAction;
      setButtonState(false);
    }

    if (prefersReducedMotion && hasIdle) {
      viewer.pause();
      viewer.currentTime = 0;
    }
  };

  actionButton?.addEventListener('pointerdown', (event) => event.stopPropagation());
  actionButton?.addEventListener('click', (event) => {
    event.stopPropagation();
    void playAction();
  });

  viewer.addEventListener('finished', finishAction);

  if (viewer.loaded) {
    handleLoad();
  } else {
    viewer.addEventListener('load', handleLoad, { once: true });
  }
}

customElements.whenDefined('model-viewer').then(() => {
  document.querySelectorAll('model-viewer.hero-mech-trick').forEach(initializeAnimatedModel);
});
