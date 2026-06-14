document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.form-container form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const service = document.getElementById('service').value;
            
            alert(`🎉 Success! Appointment Requested.\nPatient Name: ${name}\nDepartment: ${service}\nWe will contact you shortly via email.`);
            form.reset();
        });
    }
});