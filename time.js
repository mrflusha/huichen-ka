getServerTime = async () => {
  try {
    // Отправляем запрос на свой сервер (или любой публичный API)
    const response = await fetch(window.location.href, { method: 'HEAD' });
    
    // Достаем строку даты из заголовков
    const serverDateStr = response.headers.get('date'); 
    
    // Конвертируем в объект даты JS
    let serverDate = new Date(serverDateStr);
    serverDate.setHours(0, 0, 0, 0)

    
    console.log("Точное время сервера:", serverDate);
    return serverDate;
  } catch (error) {
    console.error("Ошибка получения времени:", error);
    return new Date(); // Фолбэк на локальное время в случае сбоя
  }
}

/**
 * Проверяет, прошли ли сутки (24 часа) с переданной даты в формате ISO.
 * @param {string} isoDateString - Дата в формате "2026-12-07T21:00:00.000Z"
 * @returns {boolean}
 */
function hasOneDayPassed(isoDateString) {
  const savedTimeMs = Date.parse(isoDateString);

  // Защита на случай, если с сервера пришло пустое значение или некорректная строка
  if (Number.isNaN(savedTimeMs)) {
    return false;
  }

  const ONE_DAY_MS = 86400000; // 24 * 60 * 60 * 1000
  return (Date.now() - savedTimeMs) >= ONE_DAY_MS;
}