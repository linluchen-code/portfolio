// 获取DOM元素
const eyeContainer = document.querySelector('.eye-container');
const pupil = document.querySelector('.pupil');
const iris = document.querySelector('.iris');

// 眼睛参数
const eyeWidth = 100;
const eyeHeight = 60;
const pupilRadius = 15;
const irisRadius = 6;
const maxPupilMovement = 10; // 瞳孔最大移动距离

// 监听鼠标移动事件
document.addEventListener('mousemove', (e) => {
    // 获取眼睛容器的位置和尺寸
    const rect = eyeContainer.getBoundingClientRect();
    const eyeCenterX = rect.left + eyeWidth / 2;
    const eyeCenterY = rect.top + eyeHeight / 2;
    
    // 计算鼠标相对于眼睛中心的位置
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // 计算角度和距离
    const angle = Math.atan2(mouseY - eyeCenterY, mouseX - eyeCenterX);
    const distance = Math.min(
        Math.sqrt(Math.pow(mouseX - eyeCenterX, 2) + Math.pow(mouseY - eyeCenterY, 2)),
        eyeWidth / 2 - pupilRadius
    );
    
    // 计算瞳孔和虹膜的新位置
    const movementX = Math.cos(angle) * Math.min(distance, maxPupilMovement);
    const movementY = Math.sin(angle) * Math.min(distance, maxPupilMovement);
    
    // 更新位置
    pupil.setAttribute('cx', 50 + movementX);
    pupil.setAttribute('cy', 30 + movementY);
    iris.setAttribute('cx', 50 + movementX);
    iris.setAttribute('cy', 30 + movementY);
});

// 搜索框事件
const searchBox = document.querySelector('.search-box');

// 回车键搜索
searchBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = searchBox.value.trim();
        if (searchTerm) {
            console.log('搜索内容:', searchTerm);
            // 这里可以添加实际的搜索逻辑
        }
    }
});

// 搜索图标点击事件
const searchIcon = document.querySelector('.search-icon');
searchIcon.addEventListener('click', () => {
    const searchTerm = searchBox.value.trim();
    if (searchTerm) {
        console.log('搜索内容:', searchTerm);
        // 这里可以添加实际的搜索逻辑
    }
});

// 页面切换功能
const searchPage = document.getElementById('search-page');
const imagePage = document.getElementById('image-page');
const backBtn = document.getElementById('back-btn');

// 搜索选项按钮事件
const optionBtns = document.querySelectorAll('.option-btn');
optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const option = btn.textContent;
        const searchTerm = searchBox.value.trim();
        console.log(`搜索${option}，内容:`, searchTerm);
        
        // 图片按钮切换页面
        if (option === '图片') {
            searchPage.classList.remove('active');
            imagePage.classList.add('active');
        }
        // 这里可以添加其他类型搜索的逻辑
    });
});

// 返回按钮事件
backBtn.addEventListener('click', () => {
    imagePage.classList.remove('active');
    searchPage.classList.add('active');
});