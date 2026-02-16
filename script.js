function showMessage() {
    const messages = [
        "你好！很高兴见到你 👋",
        "Hello! Nice to meet you! 🎉",
        "这是一个简单的 JavaScript 交互 💫",
        "You clicked the button! 🚀",
        "欢迎访问这个小项目 ✨"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    const messageElement = document.getElementById('message');
    
    // Fade out effect
    messageElement.style.opacity = '0';
    
    setTimeout(() => {
        messageElement.textContent = randomMessage;
        messageElement.style.transition = 'opacity 0.3s ease';
        messageElement.style.opacity = '1';
    }, 150);
}

// Add some console easter eggs
console.log('%c Hello World! ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c 查看代码 https://github.com ', 'color: #764ba2; font-size: 14px;');
