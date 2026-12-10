const commentForm = document.getElementById('comment-form');
const authorInput = document.getElementById('author-input');
const textInput = document.getElementById('text-input');
const errorMessage = document.getElementById('error-message');
const commentsList = document.getElementById('comments-list');
const commentsCount = document.getElementById('comments-count');
const emptyMessage = document.getElementById('empty-message');

const MIN_AUTHOR_LEN = 2;
const MAX_AUTHOR_LEN = 30;
const MIN_TEXT_LEN = 1;
const MAX_TEXT_LEN = 200;

let comments = [];

function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.classList.remove('hidden');
}

function hideError() {
    errorMessage.textContent = '';
    errorMessage.classList.add('hidden');
}

function validateComment(author, text) {
    if (author.length < MIN_AUTHOR_LEN || author.length > MAX_AUTHOR_LEN) {
        return `Имя должно содержать от ${MIN_AUTHOR_LEN} до ${MAX_AUTHOR_LEN} символов.`;
    }
    if (text.length < MIN_TEXT_LEN || text.length > MAX_TEXT_LEN) {
        return `Комментарий должен содержать от ${MIN_TEXT_LEN} до ${MAX_TEXT_LEN} символов.`;
    }
    return '';
}

function formatTime(date) {
    return date.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function renderComments() {
    commentsCount.textContent = String(comments.length);
    commentsList.textContent = '';

    if (comments.length === 0) {
        emptyMessage.classList.remove('hidden');
        return;
    }

    emptyMessage.classList.add('hidden');

    comments.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'comment-item';

        const topDiv = document.createElement('div');
        topDiv.className = 'comment-top';

        const metaSpan = document.createElement('span');
        metaSpan.className = 'comment-meta';
        metaSpan.textContent = `${index + 1} · ${item.author}`;

        const timeSpan = document.createElement('span');
        timeSpan.className = 'comment-time';
        timeSpan.textContent = item.time;
        metaSpan.appendChild(timeSpan);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Удалить';
        deleteBtn.addEventListener('click', () => {
            deleteComment(item.id);
        });

        topDiv.appendChild(metaSpan);
        topDiv.appendChild(deleteBtn);

        const bodyP = document.createElement('p');
        bodyP.className = 'comment-body';
        bodyP.textContent = item.text;

        li.appendChild(topDiv);
        li.appendChild(bodyP);
        commentsList.appendChild(li);
    });
}

function deleteComment(id) {
    comments = comments.filter((item) => item.id !== id);
    renderComments();
}

commentForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const cleanAuthor = authorInput.value.trim();
    const cleanText = textInput.value.trim();

    const validationError = validateComment(cleanAuthor, cleanText);
    if (validationError) {
        showError(validationError);
        return;
    }

    hideError();

    const newComment = {
        id: Date.now() + Math.random(),
        author: cleanAuthor,
        text: cleanText,
        time: formatTime(new Date())
    };

    comments.push(newComment);
    renderComments();

    authorInput.value = '';
    textInput.value = '';
});

renderComments();
