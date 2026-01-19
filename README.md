# Интерактивный Глоссарий и Семантический Граф (Mind Map)

Приложение предоставляет два режима просмотра данных:
1.  **Mind Map (Граф):** Интерактивная визуализация связей между терминами (Архитектура, Инфраструктура, DORA Metrics и др.).
2.  **Глоссарий (Список):** Подробные академические определения со ссылками на источники.

---

## 🛠 Технологический стек

### Frontend
* **React** — библиотека для построения интерфейса.
* **React Flow** — визуализация интерактивных графов и узлов.
* **Vite** — сборщик проекта.

### Backend (опционально для локальной разработки)
* **Python 3.11** & **FastAPI** — высокопроизводительный REST API.
* **PostgreSQL** — реляционная база данных.
* **SQLModel** — ORM для взаимодействия с БД.

### DevOps
* **Docker & Docker Compose** — контейнеризация всех компонентов системы.
---

## 🚀 Запуск проекта

### Вариант 1: Запуск через Docker (Рекомендуемый)
Этот способ поднимает полное окружение: Базу данных, Бэкенд и Фронтенд.

1.  **Клонируйте репозиторий:**
    ```bash
    git clone [https://github.com/ВАШ_НИК/glossary-project.git](https://github.com/ВАШ_НИК/glossary-project.git)
    cd glossary-project
    ```

2.  **Запустите контейнеры:**
    ```bash
    docker-compose up --build
    ```

3.  **Откройте в браузере:**
    * Frontend: [http://localhost:3000](http://localhost:3000)
    * Backend Docs (Swagger): [http://localhost:8000/docs](http://localhost:8000/docs)




## 📂 Структура проекта

```text
glossary-project/
├── docker-compose.yaml   # Оркестрация контейнеров
├── backend/              # API на Python (FastAPI)
│   ├── app/              # Логика приложения
│   ├── Dockerfile        # Инструкция сборки бэкенда
│   └── requirements.txt  # Зависимости Python
└── frontend/             # Клиентская часть (React)
    ├── src/
    │   ├── components/   # Компоненты MindMap и GlossaryList
    │   ├── terms.js      # Данные терминов (для статики)
    │   └── App.jsx       # Основной файл приложения
    ├── Dockerfile        # Инструкция сборки фронтенда
    └── vite.config.js    # Настройки сборщика