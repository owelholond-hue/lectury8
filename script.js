document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. РАСКРЫТИЕ И СВОРАЧИВАНИЕ ЛЕКЦИЙ
    // ==========================================
    const toggleButtons = document.querySelectorAll('.btn-toggle');

    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.lecture-card');
            const body = card.querySelector('.lecture-body');
            const isHidden = body.classList.contains('hidden');

            if (isHidden) {
                body.classList.remove('hidden');
                btn.textContent = 'Свернуть лекцию';
            } else {
                body.classList.add('hidden');
                btn.textContent = 'Начать лекцию';
            }
        });
    });

    // Кнопка "Начать лекцию" в шапке (герой-секции)
    const startBtn = document.getElementById('start-btn');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            const firstLecture = document.querySelector('.lecture-card[data-lecture="1"]');
            if (firstLecture) {
                const body = firstLecture.querySelector('.lecture-body');
                const btn = firstLecture.querySelector('.btn-toggle');
                
                // Принудительно открываем
                body.classList.remove('hidden');
                btn.textContent = 'Свернуть лекцию';
                
                // Прокручиваем к лекции
                firstLecture.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    // ==========================================
    // 2. КЛИКИ ПО КАРТЕ (SVG)
    // ==========================================
    const mapNodes = document.querySelectorAll('.map-node');
    mapNodes.forEach(node => {
        node.addEventListener('click', () => {
            const targetId = node.dataset.target;
            const lectureNum = node.dataset.lecture;
            
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }

            if (lectureNum) {
                setTimeout(() => {
                    const lecture = document.querySelector(`.lecture-card[data-lecture="${lectureNum}"]`);
                    if (lecture) {
                        const body = lecture.querySelector('.lecture-body');
                        const btn = lecture.querySelector('.btn-toggle');
                        body.classList.remove('hidden');
                        btn.textContent = 'Свернуть лекцию';
                    }
                }, 500); 
            }
        });
    });

    // ==========================================
    // 3. ТЕСТ (ПРОВЕРКА ЗНАНИЙ СРАЗУ С ОТВЕТАМИ)
    // ==========================================
    const quizForm = document.getElementById('quiz-form');
    const quizResult = document.getElementById('quiz-result');
    
    // Ключ: имя вопроса. Значение: правильный ответ.
    const correctAnswers = {
        q1: 'b', 
        q2: 'b', 
        q3: 'a', 
        q4: 'c', 
        q5: 'c'  
    };

    if (quizForm) {
        quizForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let score = 0;
            let answered = 0;
            const total = Object.keys(correctAnswers).length;

            // Сбрасываем прошлые результаты
            document.querySelectorAll('.quiz-item').forEach(el => {
                el.classList.remove('correct', 'wrong');
                // Убираем старую подсветку ответов
                el.querySelectorAll('label').forEach(lbl => {
                    lbl.style.color = ''; 
                    lbl.style.fontWeight = '';
                });
            });

            Object.keys(correctAnswers).forEach(qName => {
                const selected = quizForm.querySelector(`input[name="${qName}"]:checked`);
                const questionBlock = quizForm.querySelector(`.quiz-item[data-q="${qName.slice(1)}"]`);

                if (selected) {
                    answered++;
                    
                    // Находим все лейблы в этом вопросе
                    const labels = questionBlock.querySelectorAll('label');
                    
                    labels.forEach(label => {
                        const input = label.querySelector('input');
                        // Если этот вариант правильный — красим в зеленый
                        if (input.value === correctAnswers[qName]) {
                            label.style.color = '#a3e635'; // Зеленый
                            label.style.fontWeight = '700';
                        }
                        // Если пользователь выбрал неправильно — красим его выбор в красный
                        if (input.checked && input.value !== correctAnswers[qName]) {
                            label.style.color = '#ef4444'; // Красный
                            label.style.fontWeight = '700';
                            questionBlock.classList.add('wrong');
                        }
                    });

                    if (selected.value === correctAnswers[qName]) {
                        score++;
                        questionBlock.classList.add('correct');
                    }
                }
            });

            // Вывод результата
            if (answered === 0) {
                quizResult.textContent = `Вы не выбрали ни одного ответа.`;
                quizResult.style.color = '#facc15';
            } else if (answered < total) {
                quizResult.textContent = `Вы ответили на ${answered} из ${total} вопросов. Правильных: ${score}.`;
                quizResult.style.color = '#facc15'; 
            } else {
                quizResult.textContent = `Тест завершен! Правильных ответов: ${score} из ${total}.`;
                quizResult.style.color = score === total ? '#a3e635' : '#facc15'; 
            }
        });
    }

    // ==========================================
    // 4. ФОРМА КОНТАКТОВ
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            const nameInput = document.getElementById('name');
            const name = nameInput.value.trim();

            if (name) {
                formStatus.textContent = `Спасибо, ${name}! Ваше сообщение отправлено.`;
                formStatus.style.color = '#a3e635';
                contactForm.reset(); 
            }
        });
    }
});

    // ==========================================
    // 6. АВТОМАТИЧЕСКОЕ ОТКРЫТИЕ ЛЕКЦИИ ПРИ КЛИКЕ В МЕНЮ
    // ==========================================
    // Находим все ссылки в навигации, которые ведут на лекции
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const targetId = this.getAttribute('href').substring(1); // Убираем #
            const targetElement = document.getElementById(targetId);
            
            // Если кликнули на ссылку лекции (она является карточкой lecture-card)
            if (targetElement && targetElement.classList.contains('lecture-card')) {
                const body = targetElement.querySelector('.lecture-body');
                const btn = targetElement.querySelector('.btn-toggle');
                
                // Если лекция закрыта — открываем её
                if (body.classList.contains('hidden')) {
                    body.classList.remove('hidden');
                    btn.textContent = 'Свернуть лекцию';
                }
            }
        });
    });