// 导航栏滚动效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 移动端菜单切换
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 点击导航链接后关闭菜单
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 滚动动画
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1
});

fadeElements.forEach(el => observer.observe(el));

// 作品照片流动画廊
const showcaseImages = Array.from({ length: 33 }, (_, index) => ({
    src: `images/showcase/work-${String(index + 1).padStart(2, '0')}.webp`,
    title: `作品照片 ${String(index + 1).padStart(2, '0')}`
}));

const showcaseTrack = document.getElementById('showcaseTrack');

function createShowcaseSlide(image, index, isDuplicate = false) {
    const slide = document.createElement('button');
    slide.className = 'showcase-slide';
    slide.type = 'button';

    if (isDuplicate) {
        slide.tabIndex = -1;
        slide.setAttribute('aria-hidden', 'true');
    } else {
        slide.setAttribute('aria-label', `查看${image.title}大图`);
    }
    slide.addEventListener('click', () => openGalleryImage(image, index));

    const photo = document.createElement('img');
    photo.src = image.src;
    photo.alt = isDuplicate ? '' : image.title;
    photo.loading = 'lazy';

    slide.appendChild(photo);
    return slide;
}

if (showcaseTrack) {
    showcaseImages.forEach((image, index) => {
        showcaseTrack.appendChild(createShowcaseSlide(image, index));
    });
    showcaseImages.forEach((image, index) => {
        showcaseTrack.appendChild(createShowcaseSlide(image, index, true));
    });
    showcaseTrack.style.animationDuration = `${showcaseImages.length * 4.5}s`;
}

// 表单提交
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('该功能暂未开通，请通过以下方式联系我：\n\n📧 邮箱：3057824443@qq.com\n📱 电话：17710635120');
});

// 主题切换功能
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// 检查本地存储的主题偏好
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
    themeToggle.checked = savedTheme === 'dark';
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
    themeToggle.checked = true;
}

// 切换主题
themeToggle.addEventListener('change', () => {
    const newTheme = themeToggle.checked ? 'dark' : 'light';

    // 切换主题
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    // 添加页面过渡动画
    document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
});

// 监听系统主题变化
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
        const newTheme = e.matches ? 'dark' : 'light';
        html.setAttribute('data-theme', newTheme);
        themeToggle.checked = e.matches;
    }
});

// PCB 开发板预览模态框
function openPcbModal() {
    const modal = document.getElementById('pcbModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closePcbModal() {
    const modal = document.getElementById('pcbModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function openGalleryImage(image, index) {
    const modal = document.getElementById('galleryModal');
    const modalImage = document.getElementById('galleryModalImage');
    const modalCaption = document.getElementById('galleryModalCaption');

    modalImage.src = image.src;
    modalImage.alt = image.title;
    modalCaption.textContent = `${String(index + 1).padStart(2, '0')} / 33 · ${image.title}`;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
}

// 点击模态框背景关闭
document.getElementById('pcbModal').addEventListener('click', (e) => {
    if (e.target.id === 'pcbModal') {
        closePcbModal();
    }
});

document.getElementById('galleryModal').addEventListener('click', (e) => {
    if (e.target.id === 'galleryModal') {
        closeGalleryModal();
    }
});

// 按 ESC 键关闭模态框
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('pcbModal');
        if (modal.classList.contains('show')) {
            closePcbModal();
        }

        const galleryModal = document.getElementById('galleryModal');
        if (galleryModal.classList.contains('show')) {
            closeGalleryModal();
        }
    }
});
