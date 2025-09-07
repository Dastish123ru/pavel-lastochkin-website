:root {
    --primary: #5E35B1;
    --secondary: #3949AB;
    --accent: #FF4081;
    --gold: #FFD600;
    --dark: #1A1A2E;
    --light: #F8F9FF;
    --gray: #6C757D;
    --transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    --shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    --radius: 16px;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Montserrat', sans-serif;
    color: var(--dark);
    background-color: var(--light);
    line-height: 1.7;
    overflow-x: hidden;
    scroll-behavior: smooth;
}

body.editor-mode {
    padding-top: 60px;
}

body.editor-mode .editable {
    outline: 2px dashed rgba(94, 53, 177, 0.3);
    min-height: 50px;
    position: relative;
}

body.editor-mode .editable:hover {
    outline: 2px dashed var(--primary);
    background: rgba(94, 53, 177, 0.05);
}

body.editor-mode .editable:before {
    content: '✎';
    position: absolute;
    top: 5px;
    right: 5px;
    background: var(--primary);
    color: white;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    z-index: 10;
}

/* Стили для редактора */
#editor-panel {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background: white;
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    z-index: 2000;
    padding: 10px 20px;
}

.editor-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.editor-actions {
    display: flex;
    gap: 10px;
}

.editor-btn {
    padding: 8px 16px;
    border: 2px solid var(--primary);
    background: white;
    color: var(--primary);
    border-radius: var(--radius);
    cursor: pointer;
    font-weight: 600;
    transition: var(--transition);
}

.editor-btn:hover {
    background: var(--primary);
    color: white;
}

/* Стили для загрузки файлов */
.upload-section {
    background: white;
    padding: 100px 0;
}

.upload-container {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 40px;
}

.upload-options {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
}

.upload-card {
    border: 2px dashed var(--primary);
    border-radius: var(--radius);
    padding: 30px;
    text-align: center;
    cursor: pointer;
    transition: var(--transition);
}

.upload-card:hover {
    background: rgba(94, 53, 177, 0.05);
    transform: translateY(-5px);
}

.uploaded-files {
    background: #f8f9ff;
    border-radius: var(--radius);
    padding: 30px;
}

.files-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 15px;
    margin-top: 20px;
}

.file-item {
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
}

.file-item img,
.file-item video {
    width: 100%;
    height: 100px;
    object-fit: cover;
    display: block;
}

.file-info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 5px;
    font-size: 12px;
}

.file-actions {
    position: absolute;
    top: 5px;
    right: 5px;
    display: none;
}

.file-item:hover .file-actions {
    display: flex;
    gap: 5px;
}

.file-action {
    width: 25px;
    height: 25px;
    background: var(--primary);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 12px;
}

/* Остальные стили остаются как в предыдущей версии */
/* ... */