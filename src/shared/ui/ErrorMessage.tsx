interface ErrorMessageProps {
  message?: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return <div style={{ color: 'tomato' }}>{message ?? 'Произошла ошибка'}</div>;
}


