// Режим редактора контента
class ContentEditor {
    constructor() {
        this.isEditing = false;
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadContent();
    }
    
    setupEventListeners() {
        // Кнопка входа в режим редактора
        const editorLink = document.getElementById('editor-link');
        if (editorLink) {
            editorLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleEditor();
            });
        }
        
        // Кнопки редактора
        document.getElementById('exit-editor')?.addEventListener('click', () => this.toggleEditor());
        document.getElementById('save-content')?.addEventListener('click', () => this.saveContent());
        document.getElementById('add-text-block')?.addEventListener('click', () => this.addTextBlock());
        document.getElementById('add-image-block')?.addEventListener('click', () => this.addImageBlock());
        document.getElementById('add-video-block')?.addEventListener('click', () => this.addVideoBlock());
    }
    
    toggleEditor() {
        this.isEditing = !this.isEditing;
        const editorPanel = document.getElementById('editor-panel');
        const mainContent = document.getElementById('main-content');
        
        if (this.isEditing) {
            editorPanel.style.display = 'block';
            document.body.classList.add('editor-mode');
            this.makeContentEditable();
        } else {
            editorPanel.style.display = 'none';
            document.body.classList.remove('editor-mode');
            this.makeContentReadonly();
        }
    }
    
    makeContentEditable() {
        // Добавляем атрибут contenteditable ко всем редактируемым элементам
        document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, .editable').forEach(el => {
            el.setAttribute('contenteditable', 'true');
            el.classList.add('editable');
        });
    }
    
    makeContentReadonly() {
        // Убираем атрибут contenteditable
        document.querySelectorAll('[contenteditable="true"]').forEach(el => {
            el.setAttribute('contenteditable', 'false');
            el.classList.remove('editable');
        });
    }
    
    addTextBlock() {
        const newBlock = document.createElement('div');
        newBlock.className = 'text-block editable';
        newBlock.contentEditable = true;
        newBlock.innerHTML = '<h3>Новый заголовок</h3><p>Добавьте ваш текст здесь...</p>';
        
        // Добавляем блок перед кнопкой "Выбрать программу"
        const heroSection = document.querySelector('.hero-btns');
        heroSection.parentNode.insertBefore(newBlock, heroSection);
    }
    
    addImageBlock() {
        const imageInput = document.createElement('input');
        imageInput.type = 'file';
        imageInput.accept = 'image/*';
        imageInput.style.display = 'none';
        
        imageInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const newBlock = document.createElement('div');
                    newBlock.className = 'image-block editable';
                    newBlock.innerHTML = `
                        <img src="${e.target.result}" alt="Новое изображение" style="max-width: 100%; height: auto;">
                        <div class="image-actions">
                            <button onclick="this.parentElement.parentElement.remove()">Удалить</button>
                        </div>
                    `;
                    
                    const aboutSection = document.querySelector('.about-content');
                    aboutSection.appendChild(newBlock);
                };
                reader.readAsDataURL(file);
            }
        };
        
        document.body.appendChild(imageInput);
        imageInput.click();
        document.body.removeChild(imageInput);
    }
    
    addVideoBlock() {
        const uploadedFiles = JSON.parse(localStorage.getItem('uploadedFiles')) || [];
        const videos = uploadedFiles.filter(file => file.type === 'video');
        
        if (videos.length === 0) {
            alert('Сначала загрузите видео в разделе "Медиа"');
            return;
        }
        
        const videoSelect = document.createElement('select');
        videoSelect.innerHTML = '<option value="">Выберите видео</option>' +
            videos.map(video => `<option value="${video.url}">${video.name}</option>`).join('');
        
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.8); display: flex; align-items: center;
            justify-content: center; z-index: 10000;
        `;
        
        modal.innerHTML = `
            <div style="background: white; padding: 20px; border-radius: 8px;">
                <h3>Выберите видео</h3>
                <div style="margin: 20px 0;">${videoSelect.outerHTML}</div>
                <button id="confirm-video">Добавить</button>
                <button onclick="this.parentElement.parentElement.remove()">Отмена</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        document.getElementById('confirm-video').onclick = () => {
            const selectedUrl = videoSelect.value;
            if (selectedUrl) {
                const newBlock = document.createElement('div');
                newBlock.className = 'video-block editable';
                newBlock.innerHTML = `
                    <video src="${selectedUrl}" controls style="max-width: 100%;"></video>
                    <div class="video-actions">
                        <button onclick="this.parentElement.parentElement.remove()">Удалить</button>
                    </div>
                `;
                
                const productsSection = document.querySelector('.products-grid');
                productsSection.appendChild(newBlock);
            }
            modal.remove();
        };
    }
    
    saveContent() {
        // Сохранение изменений в localStorage
        const editedContent = [];
        document.querySelectorAll('.editable').forEach((el, index) => {
            editedContent.push({
                id: index,
                html: el.innerHTML,
                type: el.className.split(' ')[0]
            });
        });
        
        localStorage.setItem('siteContent', JSON.stringify(editedContent));
        alert('Изменения сохранены!');
    }
    
    loadContent() {
        // Загрузка сохраненного контента
        const savedContent = JSON.parse(localStorage.getItem('siteContent'));
        if (savedContent) {
            savedContent.forEach(item => {
                const elements = document.querySelectorAll(`.${item.type}`);
                if (elements[item.id]) {
                    elements[item.id].innerHTML = item.html;
                }
            });
        }
    }
}

// Инициализация редактора при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    window.contentEditor = new ContentEditor();
});