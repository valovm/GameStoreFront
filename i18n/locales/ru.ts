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
  brand: {
    name: 'GameStore',
    tagline: 'Магазин игр',
  },
  nav: {
    login: 'Войти',
    logout: 'Выйти',
    account: 'Кабинет',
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
    amountLabel: 'Сумма пополнения',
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
    [AuthErrorCode.Network]: 'Нет связи с сервером. Проверьте подключение.',
    [AuthErrorCode.Unknown]: 'Что-то пошло не так. Попробуйте позже.',
  },
}

export type MessageSchema = typeof ru
