const video = document.getElementById('video');
const btnShow = document.getElementById('btn-show');
const btnHide = document.getElementById('btn-hide');

btnHide.addEventListener('click', () => {
    video.style.display = 'none';
});

btnShow.addEventListener('click', () => {
    video.style.display = 'block';
});

const nameInput = document.getElementById('username');
nameInput.addEventListener('blur', () => {
    if (nameInput.value.trim() === '') {
        console.log('User has not entered their name.');
    }
});

const btnSubmit = document.getElementById('btn-submit');
btnSubmit.addEventListener('click', () => {
    if (nameInput.value.trim() === '') {
        console.log('User has not entered their name.');
    } else {
        console.log('Name: ' + nameInput.value);
    }
});