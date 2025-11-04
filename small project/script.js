let filesArr = [];

const fileLimit = 25000000;
const dropzoneElement = document.querySelector('.dropzone-area');
const inputElement = document.getElementById('upload-file');
const dropzoneBox = document.querySelector('.dropzone-box');
const progressContainer = document.getElementById('progress-container');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const submitButton = document.getElementById('submit-button');

const alertFileSize = (files) => {
  const totalSize = files.reduce((acc, file) => acc + file.size, 0);
  if (totalSize > fileLimit) {
    alert('File is over 25MB');
    return true;
  }
  return false;
};

const updateDropzoneFileList = (dropzoneElement, files) => {
  const fileMessage = dropzoneElement.querySelector('.file-info');
  const filesString = files.reduce((acc, file) => {
    return acc + `<li class="file-name">${file.name}, ${file.size}</li>`;
  }, '');
  fileMessage.innerHTML = `<ul>${filesString}</ul>`;
};

const updateProgress = (percent) => {
  progressFill.style.width = percent + '%';
  progressText.textContent = percent + '%';
};

const simulateUpload = (files) => {
  return new Promise((resolve) => {
    let percent = 0;
    const interval = setInterval(() => {
      percent += Math.random() * 10; // Simulate variable progress
      if (percent >= 100) {
        percent = 100;
        clearInterval(interval);
        resolve();
      }
      updateProgress(Math.floor(percent));
    }, 200); // Update every 200ms for smooth animation
  });
};

// Real upload example (uncomment and replace simulation for actual use)
// const uploadFiles = async (files) => {
//   const formData = new FormData();
//   files.forEach(file => formData.append('files', file));
//
//   return fetch('/upload-endpoint', {
//     method: 'POST',
//     body: formData
//   }).then(response => {
//     if (!response.ok) throw new Error('Upload failed');
//     return response.json();
//   });
// };

inputElement.addEventListener('change', (e) => {
  let files = Array.from(e.target.files);
  const totalSize = files.reduce((acc, file) => acc + file.size, 0);
  if (totalSize > fileLimit) {
    alert('Files are over 25MB!');
    return;
  }
  if (files.length) {
    updateDropzoneFileList(dropzoneElement, files);
  }
});

dropzoneElement.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropzoneElement.classList.add('dropzone-over');
});

['dragenter', 'dragover'].forEach(type => {
  dropzoneElement.addEventListener(type, (e) => {
    e.preventDefault();
    dropzoneElement.classList.add('dropzone-over');
  });
});

dropzoneElement.addEventListener('dragleave', (e) => {
  e.preventDefault();
  dropzoneElement.classList.remove('dropzone-over');
});

dropzoneElement.addEventListener('drop', (e) => {
  e.preventDefault();
  const files = e.dataTransfer.files;
  const totalSize = Array.from(files).reduce((acc, file) => acc + file.size, 0);
  if (totalSize > fileLimit) {
    alert('Files are over 25MB!');
    dropzoneElement.classList.remove('dropzone-over');
    return;
  }
  if (files.length) {
    filesArr = files;
    inputElement.files = files;
    updateDropzoneFileList(dropzoneElement, files);
  }
  dropzoneElement.classList.remove('dropzone-over');
});

dropzoneBox.addEventListener('reset', (e) => {
  const fileMessage = dropzoneElement.querySelector('.file-info');
  fileMessage.innerHTML = 'No Files Selected';
  progressContainer.style.display = 'none';
  submitButton.disabled = false;
  updateProgress(0);
});

dropzoneBox.addEventListener('submit', async (e) => {
  e.preventDefault();
  const myFile = document.getElementById('upload-file');
  const files = Array.from(myFile.files);
  const totalSize = files.reduce((acc, file) => acc + file.size, 0);
  if (totalSize > fileLimit) {
    alert('Files are over 25MB!');
    return;
  }
  if (files.length === 0) {
    alert('Please select files first!');
    return;
  }

  // Show progress and disable submit
  progressContainer.style.display = 'block';
  submitButton.disabled = true;
  updateProgress(0);

  try {
    // Simulate upload (replace with real upload for production)
    await simulateUpload(files);
    
    console.log('Files uploaded successfully: ', files);
    alert('Upload complete!');
    
    // Reset form after success
    dropzoneBox.reset();
    progressContainer.style.display = 'none';
    submitButton.disabled = false;
  } catch (error) {
    console.error('Upload failed:', error);
    alert('Upload failed!');
    progressContainer.style.display = 'none';
    submitButton.disabled = false;
    updateProgress(0);
  }
});