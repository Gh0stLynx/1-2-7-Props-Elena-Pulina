interface Props {
  contact: {
    email: string;
    phone?: string;
  };
}

export default function ContactInfo({ contact }: Props) {
  return (
    <div className="card">
      <div className="card-header">Контактная информация</div>
      <div className="card-content">
        <p>Email: {contact.email || 'не указано'}</p>
        <p>Телефон: {contact.phone || 'не указано'}</p>
      </div>
    </div>
  );
}
