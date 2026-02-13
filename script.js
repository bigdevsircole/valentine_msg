        function nextScreen(id) {
            // Hide all screens
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
            // Show target screen
            document.getElementById('screen-' + id).classList.add('active');
        }

        function triggerHug() {
            nextScreen(6);
            let progress = 0;
            const bar = document.getElementById('hug-progress');
            const text = document.getElementById('hug-text');
            
            const interval = setInterval(() => {
                progress += 2; // Speed of loading
                bar.style.width = progress + '%';
                text.innerText = progress + '%';

                if (progress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        nextScreen(7);
                    }, 500);
                }
            }, 50);
        }

        function handleYes() {
            nextScreen(8);
            // Optional: Add confetti here later
        }