
(() => {
    'use strict';

    // ==========================================
    // BOGATUREV DESIGN — SEASONAL SNOW EFFECT
    // Independent, lightweight, non-interactive
    // ==========================================

    try {
        const config = Object.freeze({
            endDate: new Date(2027, 0, 15).getTime(),

            desktopCount: 60,
            mobileCount: 20,

            desktopFPS: 30,
            mobileFPS: 24,

            minSize: 0.7,
            maxSize: 2.5,

            minSpeed: 15,
            maxSpeed: 45,

            minOpacity: 0.15,
            maxOpacity: 0.65,

            mobileBreakpoint: 768,

            zIndex: 9999
        });

        const id = 'bd-seasonal-snow';

        // Проверка поддержки браузером
        if (
            !window.requestAnimationFrame ||
            !window.cancelAnimationFrame ||
            !window.matchMedia
        ) return;

        // Проверка даты окончания
        if (Date.now() >= config.endDate) return;

        // Защита от повторного подключения
        if (document.getElementById(id)) return;

        const motion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        // Не запускаем при отключённых анимациях
        if (motion.matches) return;

        // Экономия трафика и ресурсов
        if (navigator.connection?.saveData) return;

        // Слабые устройства
        if (
            navigator.hardwareConcurrency &&
            navigator.hardwareConcurrency <= 2
        ) return;

        function init() {
            if (!document.body) return;
            if (document.getElementById(id)) return;
            if (Date.now() >= config.endDate) return;
            if (motion.matches) return;

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            if (!ctx) return;

            canvas.id = id;
            canvas.setAttribute('aria-hidden', 'true');
            canvas.setAttribute('role', 'presentation');
            canvas.setAttribute('inert', '');
            canvas.tabIndex = -1;

            // Полная изоляция от CSS сайта
            canvas.style.cssText = `
                all: initial !important;
                position: fixed !important;
                inset: 0 !important;
                display: block !important;
                width: 100% !important;
                height: 100% !important;
                margin: 0 !important;
                padding: 0 !important;
                border: 0 !important;
                background: transparent !important;
                pointer-events: none !important;
                user-select: none !important;
                touch-action: none !important;
                overflow: hidden !important;
                contain: strict !important;
                z-index: ${config.zIndex} !important;
            `;

            let width = 0;
            let height = 0;
            let flakes = [];
            let frameId = null;
            let resizeTimer = null;
            let lastTime = 0;
            let frameInterval = 1000 / config.desktopFPS;
            let destroyed = false;
            let suspended = false;

            const random = (min, max) =>
                Math.random() * (max - min) + min;

            function createFlake() {
                return {
                    x: random(0, width),
                    y: random(0, height),
                    size: random(
                        config.minSize,
                        config.maxSize
                    ),
                    speed: random(
                        config.minSpeed,
                        config.maxSpeed
                    ),
                    opacity: random(
                        config.minOpacity,
                        config.maxOpacity
                    ),
                    drift: random(-8, 8),
                    phase: random(0, Math.PI * 2)
                };
            }

            function resize() {
                width = window.innerWidth;
                height = window.innerHeight;

                // Ограничиваем разрешение Canvas
                // для снижения нагрузки на GPU
                const scale = Math.min(
                    window.devicePixelRatio || 1,
                    1.5,
                    1920 / Math.max(width, 1),
                    1080 / Math.max(height, 1)
                );

                canvas.width = Math.max(
                    1, Math.round(width * scale)
                );

                canvas.height = Math.max(
                    1, Math.round(height * scale)
                );

                ctx.setTransform(
                    canvas.width / Math.max(width, 1),
                    0,
                    0,
                    canvas.height / Math.max(height, 1),
                    0,
                    0
                );

                const mobile =
                    width <= config.mobileBreakpoint;

                frameInterval = 1000 / (
                    mobile
                        ? config.mobileFPS
                        : config.desktopFPS
                );

                flakes = Array.from(
                    {
                        length: mobile
                            ? config.mobileCount
                            : config.desktopCount
                    },
                    createFlake
                );
            }

            function stop() {
                if (frameId !== null) {
                    cancelAnimationFrame(frameId);
                    frameId = null;
                }

                lastTime = 0;
            }

            function destroy() {
                if (destroyed) return;

                destroyed = true;

                stop();
                clearTimeout(resizeTimer);

                window.removeEventListener(
                    'resize', onResize
                );

                window.removeEventListener(
                    'pagehide', onPageHide
                );

                window.removeEventListener(
                    'pageshow', onPageShow
                );

                document.removeEventListener(
                    'visibilitychange', update
                );

                document.removeEventListener(
                    'fullscreenchange', update
                );

                if (motion.removeEventListener) {
                    motion.removeEventListener(
                        'change', update
                    );
                } else if (motion.removeListener) {
                    motion.removeListener(update);
                }

                canvas.remove();
                flakes = [];
            }

            function animate(time) {
                frameId = null;

                try {
                    if (destroyed || suspended) return;

                    if (Date.now() >= config.endDate) {
                        destroy();
                        return;
                    }

                    if (
                        document.hidden ||
                        motion.matches ||
                        document.fullscreenElement
                    ) {
                        update();
                        return;
                    }

                    if (!lastTime) lastTime = time;

                    const elapsed = time - lastTime;

                    if (elapsed >= frameInterval) {
                        const delta = Math.min(
                            elapsed / 1000, 0.1
                        );

                        lastTime =
                            time - elapsed % frameInterval;

                        ctx.clearRect(
                            0, 0, width, height
                        );

                        for (const flake of flakes) {
                            flake.phase += delta * 0.6;

                            flake.y +=
                                flake.speed * delta;

                            flake.x += (
                                flake.drift +
                                Math.sin(flake.phase) * 6
                            ) * delta;

                            if (flake.y > height + 5) {
                                flake.y = -5;
                                flake.x = random(0, width);
                            }

                            if (flake.x > width + 5) {
                                flake.x = -5;
                            }

                            if (flake.x < -5) {
                                flake.x = width + 5;
                            }

                            ctx.globalAlpha =
                                flake.opacity;

                            ctx.fillStyle = '#ffffff';
                            ctx.beginPath();

                            ctx.arc(
                                flake.x,
                                flake.y,
                                flake.size,
                                0,
                                Math.PI * 2
                            );

                            ctx.fill();
                        }

                        ctx.globalAlpha = 1;
                    }

                    frameId =
                        requestAnimationFrame(animate);

                } catch {
                    // Ошибка снега не затрагивает сайт
                    destroy();
                }
            }

            function update() {
                if (destroyed) return;

                stop();

                if (Date.now() >= config.endDate) {
                    destroy();
                    return;
                }

                if (
                    suspended ||
                    document.hidden ||
                    motion.matches ||
                    document.fullscreenElement
                ) {
                    canvas.style.setProperty(
                        'display', 'none', 'important'
                    );
                    return;
                }

                canvas.style.setProperty(
                    'display', 'block', 'important'
                );

                frameId = requestAnimationFrame(animate);
            }

            function onResize() {
                clearTimeout(resizeTimer);

                resizeTimer = setTimeout(() => {
                    if (destroyed) return;

                    try {
                        resize();
                    } catch {
                        destroy();
                    }
                }, 150);
            }

            function onPageHide(event) {
                if (event.persisted) {
                    suspended = true;
                    stop();
                } else {
                    destroy();
                }
            }

            function onPageShow() {
                suspended = false;
                update();
            }

            try {
                resize();

                window.addEventListener(
                    'resize', onResize,
                    { passive: true }
                );

                window.addEventListener(
                    'pagehide', onPageHide
                );

                window.addEventListener(
                    'pageshow', onPageShow
                );

                document.addEventListener(
                    'visibilitychange', update
                );

                document.addEventListener(
                    'fullscreenchange', update
                );

                if (motion.addEventListener) {
                    motion.addEventListener(
                        'change', update
                    );
                } else if (motion.addListener) {
                    motion.addListener(update);
                }

                document.body.appendChild(canvas);

                update();

            } catch {
                destroy();
            }
        }

        // Запуск после загрузки основных ресурсов
        function schedule() {
            if ('requestIdleCallback' in window) {
                window.requestIdleCallback(init, {
                    timeout: 2000
                });
            } else {
                setTimeout(init, 500);
            }
        }

        if (document.readyState === 'complete') {
            schedule();
        } else {
            window.addEventListener(
                'load', schedule, { once: true }
            );
        }

    } catch {
        // При ошибке сайт продолжает работать без снега
    }

})();
