interface DatePartsTypes {
  year: string;
  month: string;
  day: string;
  hours: string;
  minutes: string;
}

// @TODO: format 함수를 하나로 만들기(확장성)
const getDateParts = (dateString: string): DatePartsTypes => {
  const date = new Date(dateString);
  return {
    year: date.getFullYear().toString(),
    month: (date.getMonth() + 1).toString().padStart(2, '0'),
    day: date.getDate().toString().padStart(2, '0'),
    hours: date.getHours().toString().padStart(2, '0'),
    minutes: date.getMinutes().toString().padStart(2, '0'),
  };
};

/**
 * ISO 8601 날짜 문자열을 YY.MM.DD 형식으로 변환
 * @param dateString - ISO 8601 형식의 날짜 문자열 (예: "2026-01-21T02:31:08.223443")
 * @returns YY.MM.DD 형식의 날짜 문자열 (예: "26.01.21")
 */
export const formatDate = (dateString: string): string => {
  if (dateString == null) return '';

  const { year, month, day } = getDateParts(dateString);
  return `${year.slice(-2)}.${month}.${day}`;
};

/**
 * ISO 8601 날짜 문자열을 YYYY.MM.DD 형식으로 변환
 * @param dateString - ISO 8601 형식의 날짜 문자열 (예: "2026-01-21T02:31:08.223443")
 * @returns YYYY.MM.DD 형식의 날짜 문자열 (예: "2026.01.21")
 */
export const formatFullDate = (dateString: string): string => {
  if (dateString == null) return '';

  const { year, month, day } = getDateParts(dateString);
  return `${year}.${month}.${day}`;
};

/**
 * ISO 8601 날짜 문자열을 오늘이면 오전/오후 HH:MM, 오늘이 아니면 YY.MM.DD 형식으로 변환
 * @param dateString - ISO 8601 형식의 날짜 문자열 (예: "2026-01-21T02:31:08.223443")
 * @returns 오늘이면 오전/오후 HH:MM, 오늘이 아니면 YY.MM.DD
 */
export const formatTodayTimeOrDate = (dateString: string): string => {
  if (!dateString) return '';

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  const now = new Date();
  const isToday =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  if (!isToday) return formatDate(dateString);

  const period = date.getHours() < 12 ? '오전' : '오후';
  const hours = (date.getHours() % 12 || 12).toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');

  return `${period} ${hours}:${minutes}`;
};

/**
 * ISO 8601 날짜 문자열을 올해면 MM.DD, 올해가 아니면 YYYY.MM.DD 형식으로 변환
 * @param dateString - ISO 8601 형식의 날짜 문자열 (예: "2026-01-21T02:31:08.223443")
 * @returns 올해면 MM.DD (예: "01.21"), 올해가 아니면 YYYY.MM.DD (예: "2024.10.08")
 */
export const formatMonthDayOrFullDate = (dateString: string): string => {
  if (!dateString) return '';

  const { year, month, day } = getDateParts(dateString);
  const isThisYear = year === new Date().getFullYear().toString();

  return isThisYear ? `${month}.${day}` : `${year}.${month}.${day}`;
};

/**
 * ISO 8601 날짜 문자열을 YYYY년 M월 D일 HH:MM 형식으로 변환
 * @param dateString - ISO 8601 형식의 날짜 문자열 (예: "2026-11-28T20:53:30.477357")
 * @returns YYYY년 M월 D일 HH:MM 형식의 날짜 문자열 (예: "2026년 11월 28일 20:53")
 */
export const formatDateTime = (dateString: string): string => {
  if (!dateString) return '';

  const { year, month, day, hours, minutes } = getDateParts(dateString);
  return `${year}년 ${Number(month)}월 ${Number(day)}일 ${hours}:${minutes}`;
};
