(() => {

    let yOffset = 0;
    let prevScrollHeight = 0;
    let currentScene = 0;
    let enterNewScene = false;
    let duration = 5000;
    let transitionTime = 1000;
    let startTime = null;
    let elapsedBeforePause = 0;
    let isPlaying = true;
    const slide = document.querySelector(".main-banner");
    let slideWidth = slide.clientWidth;
    let slideItems = document.querySelectorAll(".banner");
    const prevBtn = document.querySelector('.slide-prev');
    const nextBtn = document.querySelector('.slide-next');
    const progress = document.querySelector('.circle-time');
    const play = document.querySelector('.play');
    const stop = document.querySelector('.stop');
    const startSlide = slideItems[0];
    const endSlide = slideItems[slideItems.length - 1];
    const maxSlide = slideItems.length;
    let currSlide = 1;
    const clock = document.querySelector('.clock');
    const clockCount = 48;
    const mainVideo = document.querySelector('.main-video');
    let worldH;

    let firstclone = startSlide.cloneNode(true);
    let lastclone = endSlide.cloneNode(true);

    const radius = 30;
    const circumference = 2 * Math.PI * radius;

    progress.style.strokeDasharray = circumference;
    progress.style.strokeDashoffset = circumference;

    if (window.innerWidth <= 360) {
        worldH = 1.6;
    } else if (window.innerWidth <= 375) {
        worldH = 1.9;
    } else if (window.innerWidth <= 400) {
        worldH = 1.5;
    } else if (window.innerWidth <= 402) {
        worldH = 1.9;
    } else if (window.innerWidth <= 480) {
        worldH = 1.8;
    } else {
        worldH = 5;
    }

    const sceneInfo = [
        {
            type: 'normal',
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-0'),
            }
        },
        {
            type: 'sticky',
            heightNum: 3,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-1'),
                collection_wrap: document.querySelector('.collection-wrap'),
                collection: document.querySelectorAll('.collection > div'),
                collection_text: document.querySelectorAll('.collection-text > div'),
            },
        },
        {
            type: 'sticky',
            heightNum: 3,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-2'),
                clock: document.querySelector('.clock'),
                clock_box: document.querySelector('.clock-box'),
                clock_wrap: document.querySelector('.clock-wrap'),
                line_box: document.querySelector('.line-box1'),
                center_line: document.querySelector('.center-line'),
                clock_text: document.querySelector('.clock-text'),
            },
            values: {
                clock_rotate: [52.75, 1492.75, { start: 0.1, end: 0.2 }],
                clock_box_rotate: [75, 0, { start: 0.2, end: 0.4 }],
                line_box_rotate: [0, 360, { start: 0.4, end: 0.5 }],
                center_line_bottom: [0, 110, { start: 0.5, end: 0.6 }],
                clock_text_opacity: [0, 1, { start: 0.6, end: 0.7 }],
            }
        },
        {
            type: 'sticky',
            heightNum: 9,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-3'),
                history_wrap: document.querySelector('.history-wrap'),
                history_contents: document.querySelector('.history-contents'),
                pagination: document.querySelectorAll('.pagination-item'),
            },
            values: {
                history_contents_translateX: [0, -100, { start: 0.13, end: 0.16 }],
                history_contents_translateX1: [-100, -200, { start: 0.21, end: 0.24 }],
                history_contents_translateX2: [-200, -300, { start: 0.3, end: 0.33 }],
                history_contents_translateX3: [-300, -400, { start: 0.39, end: 0.42 }],
                history_contents_translateX4: [-400, -500, { start: 0.48, end: 0.51 }],
                history_contents_translateX5: [-600, -700, { start: 0.57, end: 0.6 }],
                history_contents_translateX6: [-700, -800, { start: 0.66, end: 0.69 }],
                history_contents_translateX7: [-800, -900, { start: 0.75, end: 0.78 }],
            }
        },
        {
            type: 'sticky',
            heightNum: worldH,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-4'),
                world_contents: document.querySelector('.world-contents-pc'),
                world1: document.querySelector('.world-contents-pc .world1'),
                world2: document.querySelector('.world-contents-pc .world2'),
                world3: document.querySelector('.world-contents-pc .world3'),
                world1_video: document.querySelector('.world-contents-pc .world1 video'),
                world2_video: document.querySelector('.world-contents-pc .world2 video'),
                world3_video: document.querySelector('.world-contents-pc .world3 video'),
            },
            values: {
                world1_rotateY: [-40, 0, { start: 0.2, end: 0.3 }],
                world1_translateX: [-40, 0, { start: 0.2, end: 0.3 }],
                world2_marginL:  [10, 32, { start: 0.2, end: 0.3 }],
                world3_marginL:  [20, 42, { start: 0.2, end: 0.3 }],
                world1_rotateY1: [0, -40, { start: 0.4, end: 0.5 }],
                world1_translateX1: [0, -40, { start: 0.4, end: 0.5 }],
                world2_rotateY: [-40, 0, { start: 0.4, end: 0.5 }],
                world2_translateX: [-40, 0, { start: 0.4, end: 0.5 }],
                world2_marginL1:  [32, 0, { start: 0.4, end: 0.5 }],
                world1_marginL:  [0, 32, { start: 0.4, end: 0.5 }],
                world2_rotateY1: [0, -40, { start: 0.6, end: 0.7 }],
                world2_translateX1: [0, -40, { start: 0.6, end: 0.7 }],
                world3_rotateY: [-40, 0, { start: 0.6, end: 0.7 }],
                world3_translateX: [-40, 0, { start: 0.6, end: 0.7 }],
                world2_marginL2:  [0, 42, { start: 0.6, end: 0.7 }],
                world3_marginL1:  [42, 0, { start: 0.6, end: 0.7 }],
            }
        },
    ];

    function setLayout(){
        for (let i = 0; i < sceneInfo.length; i++){
            if (sceneInfo[i].type === 'sticky') {
				sceneInfo[i].scrollHeight = sceneInfo[i].heightNum * window.innerHeight;
			} else if (sceneInfo[i].type === 'normal') {
				sceneInfo[i].scrollHeight = sceneInfo[i].objs.container.offsetHeight;
			}
            sceneInfo[i].objs.container.style.height = `${sceneInfo[i].scrollHeight}px`;
        }

        yOffset = window.pageYOffset;
        let totalScrollHeight = 0;
		for (let i = 0; i < sceneInfo.length; i++) {
			totalScrollHeight += sceneInfo[i].scrollHeight;
			if (totalScrollHeight >= yOffset) {
				currentScene = i;
				break;
			}
		}
        document.body.setAttribute('id', `show-scene-${currentScene}`);
    }

    function calcValues(values, currentYOffset){
        let rv;

        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        if(values.length === 3){
            const partScrollStart = values[2].start * scrollHeight;
			const partScrollEnd = values[2].end * scrollHeight;
			const partScrollHeight = partScrollEnd - partScrollStart;

            if (currentYOffset >= partScrollStart && currentYOffset <= partScrollEnd) {
				rv = (currentYOffset - partScrollStart) / partScrollHeight * (values[1] - values[0]) + values[0];
			} else if (currentYOffset < partScrollStart) {
				rv = values[0];
			} else if (currentYOffset > partScrollEnd) {
				rv = values[1];
			}
        } else {
            rv = scrollRatio * (values[1] - values[0]) + values[0];
        }

        return rv;
    }

    function playAnimation(){
        const objs = sceneInfo[currentScene].objs;
		const values = sceneInfo[currentScene].values;
        const currentYOffset = yOffset - prevScrollHeight;
        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        switch (currentScene){
            case 0:
                sceneInfo[1].objs.collection_wrap.classList.remove('sticky');
            break;
            case 1:
                sceneInfo[2].objs.clock_wrap.classList.remove('sticky');
                objs.collection_wrap.classList.add('sticky');

                if (scrollRatio <= 0.3) {
                    objs.collection[1].classList.remove('collection-on');
                    objs.collection[0].classList.add('collection-on');
                    objs.collection_text.forEach(idx => idx.classList.remove('collection-on'));
                    objs.collection_text[0].classList.add('collection-on');
                } else if (scrollRatio <= 0.5) {
                    objs.collection[2].classList.remove('collection-on');
                    objs.collection[1].classList.add('collection-on');
                    objs.collection_text.forEach(idx => idx.classList.remove('collection-on'));
                    objs.collection_text[1].classList.add('collection-on');
                } else if (scrollRatio <= 0.7) {
                    objs.collection[2].classList.add('collection-on');
                    objs.collection_text.forEach(idx => idx.classList.remove('collection-on'));
                    objs.collection_text[2].classList.add('collection-on');
                }
            break;
            case 2:
                objs.clock.style.transform = `rotate(${calcValues(values.clock_rotate, currentYOffset)}deg)`;
                objs.clock_box.style.transform = `translate(-50%, -50%) rotateX(${calcValues(values.clock_box_rotate, currentYOffset)}deg)`;
                objs.line_box.style.transform = `rotate(${calcValues(values.line_box_rotate, currentYOffset)}deg)`;
                objs.center_line.style.bottom = `${calcValues(values.center_line_bottom, currentYOffset)}%`;
                objs.clock_text.style.opacity = `${calcValues(values.clock_text_opacity, currentYOffset)}`;

                if (scrollRatio >= 0.8) {
                    objs.clock_wrap.classList.remove('sticky');
                    objs.clock_wrap.style.marginTop = `${scrollHeight * 0.8}px`;
                    objs.container.style.marginBottom = `-${scrollHeight * 0.71}px`;
                } else {
                    objs.clock_wrap.classList.add('sticky');
                    objs.clock_wrap.style.marginTop = 0;
                    objs.container.style.marginBottom = 0;
                }

            break;
            case 3:
                objs.history_wrap.classList.remove('sticky');

                if (scrollRatio >= 0.06) {
                    objs.history_wrap.classList.add('sticky');
                }

                if (scrollRatio <= 0.19) {
                    objs.history_contents.style.transform = `translateX(${calcValues(values.history_contents_translateX, currentYOffset)}%)`;
                } else if (scrollRatio <= 0.27) {
                    objs.history_contents.style.transform = `translateX(${calcValues(values.history_contents_translateX1, currentYOffset)}%)`;
                } else if (scrollRatio <= 0.36) {
                    objs.history_contents.style.transform = `translateX(${calcValues(values.history_contents_translateX2, currentYOffset)}%)`;
                } else if (scrollRatio <= 0.45) {
                    objs.history_contents.style.transform = `translateX(${calcValues(values.history_contents_translateX3, currentYOffset)}%)`;
                } else if (scrollRatio <= 0.54) {
                    objs.history_contents.style.transform = `translateX(${calcValues(values.history_contents_translateX4, currentYOffset)}%)`;
                } else if (scrollRatio <= 0.63) {
                    objs.history_contents.style.transform = `translateX(${calcValues(values.history_contents_translateX5, currentYOffset)}%)`;
                } else if (scrollRatio <= 0.72) {
                    objs.history_contents.style.transform = `translateX(${calcValues(values.history_contents_translateX6, currentYOffset)}%)`;
                } else if (scrollRatio <= 0.81) {
                    objs.history_contents.style.transform = `translateX(${calcValues(values.history_contents_translateX7, currentYOffset)}%)`;
                }

                if (scrollRatio >= 0.87) {
                    objs.history_wrap.classList.remove('sticky');
                    objs.history_wrap.style.marginTop = `${scrollHeight * 0.78}px`;
                } else {
                    objs.history_wrap.style.marginTop = 0;
                }        
            break;
            case 4:
                objs.world1_video.pause();
                objs.world1_video.currentTime = 0;
                objs.world2_video.pause();
                objs.world2_video.currentTime = 0;
                objs.world3_video.pause();
                objs.world3_video.currentTime = 0;
                
                if (0.03 <= scrollRatio && scrollRatio < 0.9) {
                    objs.world_contents.classList.add('sticky');
                } else {
                    objs.world_contents.classList.remove('sticky');
                }

                if (scrollRatio >= 0.9) {
                    objs.world_contents.style.marginTop = `${scrollHeight * 0.85}px`;
                } else {
                    objs.world_contents.style.marginTop = 0;
                }

                if (scrollRatio <= 0.35) {
                    objs.world1.style.transform = `rotateY(${calcValues(values.world1_rotateY, currentYOffset)}deg) translateX(${calcValues(values.world1_translateX, currentYOffset)}%)`;
                    objs.world2.style.marginLeft = `${calcValues(values.world2_marginL, currentYOffset)}%`;
                    objs.world3.style.marginLeft = `${calcValues(values.world3_marginL, currentYOffset)}%`;
                } else if (scrollRatio <= 0.55) {
                    objs.world1.style.transform = `rotateY(${calcValues(values.world1_rotateY1, currentYOffset)}deg) translateX(${calcValues(values.world1_translateX1, currentYOffset)}%)`;
                    objs.world2.style.transform = `rotateY(${calcValues(values.world2_rotateY, currentYOffset)}deg) translateX(${calcValues(values.world2_translateX, currentYOffset)}%)`;
                    objs.world1.style.marginLeft = `${calcValues(values.world1_marginL, currentYOffset)}%`;
                    objs.world2.style.marginLeft = `${calcValues(values.world2_marginL1, currentYOffset)}%`;
                } else if (scrollRatio <= 0.75) {
                    objs.world2.style.transform = `rotateY(${calcValues(values.world2_rotateY1, currentYOffset)}deg) translateX(${calcValues(values.world2_translateX1, currentYOffset)}%)`;
                    objs.world3.style.transform = `rotateY(${calcValues(values.world3_rotateY, currentYOffset)}deg) translateX(${calcValues(values.world3_translateX, currentYOffset)}%)`;
                    objs.world2.style.marginLeft = `${calcValues(values.world2_marginL2, currentYOffset)}%`;
                    objs.world3.style.marginLeft = `${calcValues(values.world3_marginL1, currentYOffset)}%`;
                }

                if (scrollRatio >= 0.7) {
                    objs.world2_video.pause();
                    objs.world2_video.currentTime = 0;
                    objs.world3_video.play();
                } else if (scrollRatio >= 0.5) {
                    objs.world1_video.pause();
                    objs.world1_video.currentTime = 0;
                    objs.world3_video.pause();
                    objs.world3_video.currentTime = 0;
                    objs.world2_video.play();
                } else if (scrollRatio >= 0.3) {
                    objs.world1_video.play();
                }
            break;
        }
    }
    const history = document.querySelectorAll('.history-contents > div');
    const pagination = document.querySelectorAll('.pagination-item');

    const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = [...history].indexOf(entry.target);

                pagination.forEach(dot => dot.classList.remove('pagination-on'));
                pagination[index].classList.add('pagination-on');
            }
        });
    },
    {
        threshold: 0.5
    }
    );

    history.forEach(banner => observer.observe(banner));

    function scrollLoop(){
        enterNewScene = false;
        prevScrollHeight = 0;
        for (let i = 0; i < currentScene; i++) {
			prevScrollHeight += sceneInfo[i].scrollHeight;
		}

        if (yOffset < prevScrollHeight + sceneInfo[currentScene].scrollHeight) {
			document.body.classList.remove('scroll-effect-end');
		}

        if (yOffset > prevScrollHeight + sceneInfo[currentScene].scrollHeight){
            enterNewScene = true;
            if (currentScene === sceneInfo.length -1) {
                document.body.classList.add('scroll-effect-end');
            }
            if (currentScene < sceneInfo.length -1) {
                currentScene++;
            }
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (yOffset < prevScrollHeight){
            enterNewScene = true;
            if (currentScene === 0) return;
            currentScene--;
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (enterNewScene) return;

        playAnimation();
    }

    function nextMove() {
        currSlide++;
        progressElapsed = 0;

        if (currSlide <= maxSlide) {
            slide.style.left = `-${slideWidth * currSlide}px`;
        } else {
            currSlide = 0;
            slide.style = `transition: ${0}s; left: -${slideWidth * currSlide}px`;
            currSlide++;
            setTimeout(() => {
            slide.style = `transition: ${1}s; left: -${slideWidth * currSlide}px`;
            }, 0);
        }
    }

    function prevMove() {
        currSlide--;
        progressElapsed = 0;

        if (currSlide > 0) {
            slide.style.left = `-${slideWidth * currSlide}px`;
        } else {
            currSlide = maxSlide + 1;
            slide.style = `transition: ${0}s; left: -${slideWidth * currSlide}px`;
            currSlide--;
            setTimeout(() => {
            slide.style = `transition: ${1}s; left: -${slideWidth * currSlide}px`;
            }, 0);
        }
    }

    function animate(time) {
        if (!isPlaying) return;

        if (!startTime) {
            startTime = time - elapsedBeforePause;
        }

        let elapsed = time - startTime;

        let percent = elapsed / duration;
        if (percent > 1) percent = 1;

        let offset = circumference * (1 - percent);
        progress.style.strokeDashoffset = offset;

        if (elapsed >= duration - transitionTime) {
            nextMove();

            startTime = time;
            elapsedBeforePause = 0; 
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener('unhandledrejection', (event) => {
        if (event.reason && event.reason.name === 'AbortError') {
            event.preventDefault();
        }
    });

    window.addEventListener('load', () => {
        document.body.classList.remove('before-load');

        setLayout();

        slide.appendChild(firstclone);
        slide.prepend(lastclone);

        slideWidth = slide.clientWidth;
        let offset = slideWidth * currSlide;
        slide.style.left = `${-offset}px`;

        requestAnimationFrame(animate);

        if (window.innerWidth <= 480) {
            mainVideo.src = 'images/video/vcam.mp4';
        } else {
            mainVideo.src = 'images/video/vca.mp4';
        }

        let startPoint = 0;
        let endPoint = 0;

        slide.addEventListener("mousedown", (e) => {
            startPoint = e.pageX;
        });

        slide.addEventListener("mouseup", (e) => {
            endPoint = e.pageX;
            if (startPoint < endPoint) {
                prevMove();
            } else if (startPoint > endPoint) {
                nextMove();
            }
        });

        slide.addEventListener("touchstart", (e) => {
            startPoint = e.touches[0].pageX;
        });
        slide.addEventListener("touchend", (e) => {
            e.preventDefault();
            endPoint = e.changedTouches[0].pageX;
            if (startPoint < endPoint) {
                prevMove();
            } else if (startPoint > endPoint) {
                nextMove();
            }
        });

        nextBtn.addEventListener("click", () => {
            nextMove();
            isPlaying = false;
            if (startTime) {
                elapsedBeforePause = performance.now() - startTime;
                stop.classList.add('controls-hide');
                play.classList.remove('controls-hide');
            }
        });

        prevBtn.addEventListener("click", () => {
            prevMove();
            isPlaying = false;
            if (startTime) {
                elapsedBeforePause = performance.now() - startTime;
                stop.classList.add('controls-hide');
                play.classList.remove('controls-hide');
            }
        });

        play.onclick = () => {
            if (!isPlaying) {
                isPlaying = true;
                startTime = null;
                requestAnimationFrame(animate);
                play.classList.add('controls-hide');
                stop.classList.remove('controls-hide');
            }
        };

        stop.onclick = () => {
            isPlaying = false;

            if (startTime) {
                elapsedBeforePause = performance.now() - startTime;
                stop.classList.add('controls-hide');
                play.classList.remove('controls-hide');
            }
        };

        for (let i = 0; i < clockCount; i++) {
            const clockLine = document.createElement('div');
            clockLine.className = 'clock-line';

            const angle = (360 / clockCount) * i;
            clockLine.style.transform = `rotate(${angle}deg)`;

            const clockRect = document.createElement('div');
            clockRect.className = 'clock-rect';

            clockLine.appendChild(clockRect);

            clock.appendChild(clockLine);

            if ((i + 1) % 6 === 0) {
                const years = [1895, 1910, 1930, 1950, 1970, 1990, 2010, 2026];

                clockLine.classList.add('line-bold');

                const clockNum = document.createElement('div');
                clockNum.className = 'clock-num';

                clockLine.appendChild(clockNum);

                const clockYear = document.querySelectorAll(".clock-num");

                clockYear.forEach((el, index) => {
                    el.innerText = years[index];
                });
            }
        }

        let tempYOffset = yOffset;
		let tempScrollCount = 0;
		if (yOffset > 0) {
			let siId = setInterval(() => {
				window.scrollTo(0, tempYOffset);
				tempYOffset -= 5;
	
				if (tempScrollCount > 20) {
					clearInterval(siId);
				}
				tempScrollCount++;
			}, 20);
		}

        const header = document.querySelector(".header");
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            yOffset = window.pageYOffset;
            scrollLoop();

            const currentScroll = window.scrollY;

            if(currentScroll <= 0){
                header.classList.remove("hide");
                return;
            }

            if(currentScroll > lastScroll){
                header.classList.add("hide");
            } else {
                header.classList.remove("hide");
            }

            lastScroll = currentScroll;
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                window.location.reload();
            }

            slideWidth = slide.clientWidth;
        });

        window.addEventListener('orientationchange', () => {
            scrollTo(0, 0);
            setTimeout(() => {
                window.location.reload();
            }, 500);
        });
    });
})();