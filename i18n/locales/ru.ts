import { AuthErrorCode } from '@/domain/errors/auth-error'

/**
 * Russian dictionary. Component code references only these keys — no literal
 * user-facing strings live in `.vue` files. Error messages are keyed by the
 * internal {@link AuthErrorCode}, so backend wording never leaks into the UI.
 */
export const ru = {
  common: {
    appName: 'GameStore',
    loading: 'Загрузка…',
    retry: 'Повторить',
  },
  // Labels for non-ISO (game) currencies that Intl can't format.
  currency: {
    CREDITS: '🪙',
  },
  brand: {
    name: 'GameStore',
    tagline: 'Магазин игр',
  },
  nav: {
    login: 'Войти',
    logout: 'Выйти',
    account: 'Кабинет',
    play: 'Играть',
  },
  landing: {
    hero: {
      title: 'Играй. Развлекайся. Побеждай.',
      subtitle: 'GameStore собирает лучшие игры и проводит турниры каждую неделю.',
      cta: 'Начать играть',
    },
    games: {
      title: 'Коллекция хороших игр',
      subtitle: 'Мы отбираем только то, во что действительно хочется играть.',
      curated: {
        title: 'Отобранные игры',
        text: 'Каждый тайтл проходит наш придирчивый отбор.',
      },
      fresh: {
        title: 'Новинки каждую неделю',
        text: 'Свежие релизы появляются регулярно.',
      },
      anywhere: {
        title: 'Играй где угодно',
        text: 'Десктоп, планшет, телефон — всё адаптивно.',
      },
    },
    tournaments: {
      title: 'Турниры и призы',
      subtitle: 'Соревнуйся с игроками, поднимайся в рейтинге и забирай награды.',
      stat1: '120+',
      stat1label: 'турниров проведено',
      stat2: '5 000+',
      stat2label: 'игроков в сообществе',
      stat3: '24/7',
      stat3label: 'игры онлайн',
    },
    cta: {
      title: 'Готов начать?',
      subtitle: 'Заходи, пополняй баланс и погружайся в игру.',
      button: 'Войти и играть',
    },
  },
  footer: {
    copyright: '© {year} GameStore. Все права защищены.',
  },
  auth: {
    title: 'Вход в GameStore',
    subtitle: 'Вход без пароля — по коду из письма',
    email: {
      label: 'Электронная почта',
      // `@` is escaped via literal interpolation — vue-i18n treats a bare `@`
      // as its linked-message syntax, which would fail to compile.
      placeholder: "you{'@'}example.com",
      submit: 'Получить код',
      hint: 'Пришлём 6-значный код на этот адрес',
    },
    otp: {
      title: 'Введите код',
      sentTo: 'Код отправлен на {email}',
      label: 'Код из письма',
      submit: 'Войти',
      resend: 'Отправить код повторно',
      resendIn: 'Отправить повторно можно через {seconds} с',
      changeEmail: 'Изменить адрес',
    },
  },
  home: {
    title: 'Личный кабинет',
    welcome: 'Вы вошли в систему',
    email: 'Почта',
    memberSince: 'В GameStore с',
    balance: 'Баланс',
    logout: 'Выйти',
  },
  topup: {
    add: 'Пополнить баланс',
    title: 'Пополнение баланса',
    amountLabel: 'Сумма пополнения, ₽',
    willGet: 'Вы получите',
    pay: 'Оплатить',
    processing: 'Платёж обрабатывается…',
    processingHint: 'Завершите оплату в открывшемся окне платёжной системы.',
    reopen: 'Открыть окно оплаты снова',
    back: 'Вернуться назад',
    success: 'Баланс успешно пополнен',
    newBalance: 'Новый баланс',
    close: 'Закрыть',
    retry: 'Попробовать ещё раз',
    error: 'Не удалось выполнить платёж. Попробуйте ещё раз.',
  },
  errors: {
    [AuthErrorCode.InvalidCode]: 'Неверный код. Проверьте и попробуйте снова.',
    [AuthErrorCode.CodeExpired]: 'Срок действия кода истёк. Запросите новый.',
    [AuthErrorCode.NoActiveCode]: 'Активный код не найден. Запросите новый.',
    [AuthErrorCode.TooManyAttempts]: 'Слишком много попыток. Запросите новый код.',
    [AuthErrorCode.Throttled]: 'Слишком часто. Подождите перед повторной отправкой.',
    [AuthErrorCode.Validation]: 'Проверьте правильность введённых данных.',
    [AuthErrorCode.Unauthorized]: 'Сессия недействительна. Войдите заново.',
    [AuthErrorCode.InsufficientFunds]: 'Недостаточно средств на балансе.',
    [AuthErrorCode.CurrencyMismatch]: 'Валюта не совпадает с валютой счёта.',
    [AuthErrorCode.InvalidAmount]: 'Некорректная сумма.',
    [AuthErrorCode.PaymentNotFound]: 'Платёж не найден.',
    [AuthErrorCode.Network]: 'Нет связи с сервером. Проверьте подключение.',
    [AuthErrorCode.Unknown]: 'Что-то пошло не так. Попробуйте позже.',
  },
  game: {
    loading: 'Загрузка игры…',
    insufficientTitle: 'Недостаточно средств',
    insufficient: 'Пополните баланс, чтобы продолжить.',
    failedTitle: 'Покупка не прошла',
  },
  purchase: {
    demoTitle: 'Игровой магазин (демо)',
    demoHint: 'Игра вызывает метод покупки — проект списывает с баланса.',
    buy: 'Купить',
    chargedTitle: 'Покупка совершена',
    charged: 'Списано {amount}',
    declinedTitle: 'Покупка отклонена',
    items: {
      sword: 'Меч героя',
      shield: 'Щит стража',
      potion: 'Зелье здоровья',
    },
  },
}

export type MessageSchema = typeof ru
