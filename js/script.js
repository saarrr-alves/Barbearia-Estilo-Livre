const alertPlaceholder = document.getElementById('liveAlertPlaceholder');
const appendAlert = (message, type) => {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = [
        `<div class="alert alert-${type} alert-dismissible" role="alert">`,
        `   <div>${message}</div>`,
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
    ].join('');
    alertPlaceholder.append(wrapper);
}

const form = document.querySelector('#contact form');
form.addEventListener('submit', function (event) {
    event.preventDefault();
    appendAlert('Mensagem enviada com sucesso!', 'success');
    form.reset();
    setTimeout(() => {
        alertPlaceholder.innerHTML = '';
    }, 5000);
});