# Тестовое задание в WB-Tech

### Деплой: [ссылка](https://wb-tech-bcm3e3gqw-samerspcs-projects.vercel.app/)

### Технологии
- **React 18**
- **TypeScript**
- **Vite**
- **Material-UI** 
- **Redux Toolkit** 
- **Redux Thunk** 
- **React Router v6** - клиентская маршрутизация

## Архитектура

```
src/
├── app/                    # Инициализация приложения
│   ├── App.tsx            # Корневой компонент с роутингом
│   └── store.ts           # Redux store конфигурация
├── pages/                 # Страницы приложения
│   ├── UsersListPage.tsx  # Список пользователей (/)
│   └── UserDetailPage.tsx # Детали пользователя (/users/:id)
├── entities/              # Бизнес-сущности
│   └── user/
│       ├── types.ts       # TypeScript типы
│       ├── api.ts         # HTTP клиент для API
│       ├── model/
│       │   └── slice.ts   # Redux slice с thunks
│       └── components/
│           ├── UserCard.tsx      # Карточка пользователя
│           ├── UserEditForm.tsx  # Форма редактирования
│           └── CreateUserForm.tsx # Форма создания
└── shared/                # Переиспользуемые модули
    ├── api/
    │   └── index.ts       # HTTP клиент
    ├── constants/
    │   └── endpoints.ts   # API endpoints
    └── ui/                # UI компоненты
        ├── Modal.tsx           # Модальные окна
        ├── Pagination.tsx      # Пагинация
        ├── Loader.tsx          # Загрузка
        ├── ErrorMessage.tsx    # Ошибки
        └── UsersGridSkeleton.tsx # Скелетоны
```