// Конфигурация Firebase (замените на ваши данные)
const firebaseConfig = {
    apiKey: "ваш-api-key",
    authDomain: "ваш-project.firebaseapp.com",
    projectId: "ваш-project-id",
    storageBucket: "ваш-project.appspot.com",
    messagingSenderId: "ваш-sender-id",
    appId: "ваш-app-id"
};

// Инициализация Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const storage = firebase.storage();

// Функции для работы с Firebase
class FirebaseService {
    // Загрузка файла в Firebase Storage
    static async uploadFile(file, path = 'uploads/') {
        try {
            const storageRef = storage.ref();
            const fileRef = storageRef.child(path + file.name);
            const snapshot = await fileRef.put(file);
            const downloadURL = await snapshot.ref.getDownloadURL();
            return downloadURL;
        } catch (error) {
            console.error('Ошибка загрузки файла:', error);
            throw error;
        }
    }
    
    // Сохранение данных о файле в Firestore
    static async saveFileData(fileData) {
        try {
            const docRef = await db.collection('uploads').add({
                ...fileData,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            return docRef.id;
        } catch (error) {
            console.error('Ошибка сохранения данных:', error);
            throw error;
        }
    }
    
    // Получение списка файлов
    static async getFiles(limit = 20) {
        try {
            const snapshot = await db.collection('uploads')
                .orderBy('createdAt', 'desc')
                .limit(limit)
                .get();
            
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error('Ошибка получения файлов:', error);
            throw error;
        }
    }
    
    // Удаление файла
    static async deleteFile(fileId, filePath) {
        try {
            // Удаляем из Firestore
            await db.collection('uploads').doc(fileId).delete();
            
            // Удаляем из Storage
            const storageRef = storage.ref();
            const fileRef = storageRef.child(filePath);
            await fileRef.delete();
            
            return true;
        } catch (error) {
            console.error('Ошибка удаления файла:', error);
            throw error;
        }
    }
}

// Интеграция с основной логикой
async function handleFirebaseUpload(file, type) {
    try {
        // Показываем индикатор загрузки
        showLoadingIndicator();
        
        // Загружаем файл в Storage
        const path = `${type}s/${Date.now()}_${file.name}`;
        const downloadURL = await FirebaseService.uploadFile(file, path);
        
        // Сохраняем метаданные в Firestore
        const fileData = {
            name: file.name,
            type: type,
            url: downloadURL,
            size: file.size,
            path: path,
            uploader: currentUser ? currentUser.email : 'anonymous'
        };
        
        await FirebaseService.saveFileData(fileData);
        
        // Обновляем интерфейс
        loadUploadedFiles();
        hideLoadingIndicator();
        alert('Файл успешно загружен в облако!');
        
    } catch (error) {
        hideLoadingIndicator();
        alert('Ошибка загрузки файла: ' + error.message);
    }
}

// Вспомогательные функции
function showLoadingIndicator() {
    // Реализация индикатора загрузки
}

function hideLoadingIndicator() {
    // Скрытие индикатора загрузки
}