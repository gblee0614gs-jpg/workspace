// Tab Navigation
const tabButtons = document.querySelectorAll('button[data-tab]');
const tabContents = document.querySelectorAll('[data-tab-content]');

if (tabButtons.length > 0) {
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');

            // Remove active state from all buttons
            tabButtons.forEach(btn => {
                btn.classList.remove('border-b-2', 'border-green-600', 'text-green-600');
                btn.classList.add('text-gray-500');
            });

            // Hide all contents
            tabContents.forEach(content => {
                content.classList.add('hidden');
            });

            // Add active state to clicked button
            button.classList.add('border-b-2', 'border-green-600', 'text-green-600');
            button.classList.remove('text-gray-500');

            // Show selected content
            document.querySelector(`[data-tab-content="${tabName}"]`)?.classList.remove('hidden');
        });
    });
}
