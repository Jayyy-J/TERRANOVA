import api from './api';

const uploadImagen = (file) => {
    const formData = new FormData();
    formData.append('imagen', file);

    return api.post('/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

const uploadService = {
    uploadImagen,
};

export default uploadService;
