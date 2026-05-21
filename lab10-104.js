// --------------- 配置区（可根据需要修改） ---------------

// 每个轮播图至少5张图片，这里用示例图片，可替换为自己的图片地址

const carouselList = [
    {
        id: "carousel1",
        images: [
            "images/1.png",
            "images/2.png",
            "images/3.png",
            "images/4.png",
            "images/5.png"
        ]
    },
    {
        id: "carousel2",
        images: [
            "images/11.png",
            "images/12.png",
            "images/13.png",
            "images/14.png",
            "images/15.png"
        ]
    },
    {
        id: "carousel3",
        images: [
            "images/21.png",
            "images/22.png",
            "images/23.png",
            "images/24.png",
            "images/25.png"
        ]
    },
    {
        id: "carousel4",
        images: [
            "images/31.png",
            "images/32.png",
            "images/33.png",
            "images/34.png",
            "images/35.png"
        ]
    },
    {
        id: "carousel5",
        images: [
            "images/41.png",
            "images/42.png",
            "images/43.png",
            "images/44.png",
            "images/45.png"
        ]
    },
    {
        id: "carousel6",
        images: [
           "images/51.png",
            "images/52.png",
            "images/53.png",
            "images/54.png",
            "images/55.png"
        ]
    },
    {
        id: "carousel7",
        images: [
            "images/61.png",
            "images/62.png",
            "images/63.png",
            "images/64.png",
            "images/65.png"
        ]
    },
    {
        id: "carousel8",
        images: [
            "images/71.png",
            "images/72.png",
            "images/73.png",
            "images/74.png",
            "images/75.png"
        ]
    },
    {
        id: "carousel9",
        images: [
            "images/81.png",
            "images/82.png",
            "images/83.png",
            "images/84.png",
            "images/85.png"
        ]
    }
];

// 轮播切换速度（毫秒），这里设为2秒一张
const slideInterval = 2000;
// 方向切换时间（题目要求30秒）
const directionSwitchTime = 30 * 1000;
// --------------- 配置结束 ---------------

// 全局状态：初始方向 从左到右
let isLeftToRight = true;
// 存储每个轮播的状态
const carouselStates = [];

// 初始化所有轮播图
carouselList.forEach(data => {
    const carouselEl = document.getElementById(data.id);
    if (!carouselEl) return;

    // 插入图片
    data.images.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        carouselEl.appendChild(img);
    });

    // 保存轮播状态
    carouselStates.push({
        el: carouselEl,
        count: data.images.length,
        index: 0
    });
});

// 更新单个轮播位置
function updateCarousel(carousel) {
    const width = carousel.el.clientWidth;
    carousel.el.style.transform = `translateX(-${carousel.index * width}px)`;
}

// 轮播主逻辑
function slide() {
    carouselStates.forEach(carousel => {
        if (isLeftToRight) {
            // 从左到右：索引递增，到最后一张回到0
            carousel.index++;
            if (carousel.index >= carousel.count) {
                carousel.index = 0;
            }
        } else {
            // 从右到左：索引递减，到第一张回到最后一张
            carousel.index--;
            if (carousel.index < 0) {
                carousel.index = carousel.count - 1;
            }
        }
        updateCarousel(carousel);
    });
}

// 启动轮播定时器
setInterval(slide, slideInterval);

// 每30秒切换一次方向
setInterval(() => {
    isLeftToRight = !isLeftToRight;
}, directionSwitchTime);

// 窗口大小变化时重新适配
window.addEventListener("resize", () => {
    carouselStates.forEach(updateCarousel);
});