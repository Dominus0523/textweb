//返回顶部功能
document.querySelector('footer a').addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth' 
    });
});


// 为热点列表项添加点击提示
const hotItems = document.querySelectorAll('.ll');
hotItems.forEach(item => {
    item.addEventListener('click', function () {
        const text = this.textContent.trim();
        alert(`你点击了热点：${text}`);
        // window.location.href =
    });
});

//页面加载完成后，简单提示
window.addEventListener('load', function () {
    setTimeout(() => {
        alert('欢迎来到我的个人博客～');
    }, 1000);
});