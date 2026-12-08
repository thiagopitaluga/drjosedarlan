export const doctor = {
  name: 'Dr. José Darlan',
  fullName: 'Dr. José Darlan Pinheiro Domingues',
  specialty: 'Neurologista e neurofisiologista clínico',
  crm: 'CRM-SP 170771',
  rqe: 'Neurologia · RQE 55704',
  neuroRqe: 'Neurofisiologia Clínica · RQE 557041',
  phone: '5511934072227',
  phoneLabel: '(11) 93407-2227',
  address: 'Rua Paulino Corado, 20 · Sala 105',
  neighborhood: 'Jardim Santa Teresa · Jundiaí, SP',
  postalCode: '13211-413',
  hours: 'Segunda a sexta, das 8h às 17h',
  instagram: 'https://www.instagram.com/omeuneurologista/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Rua+Paulino+Corado+20+Jundiai+SP',
  url: 'https://drjosedarlan.vercel.app',
  message: 'Olá! Conheci o trabalho do Dr. José Darlan pelo site e gostaria de informações para agendar uma consulta em Jundiaí.',
};
export const contactUrl = (message = doctor.message) => `https://wa.me/${doctor.phone}?text=${encodeURIComponent(message)}`;

export const pageCopy = {
  manifesto: 'Antes de olhar os exames, é preciso ouvir a sua história.',
  purpose: {
    bridge: 'Conhecer a sua história para cuidar do que importa para você:',
    lines: ['Com clareza sobre os próximos passos.', 'Com espaço para participar das decisões.', 'Com presença ao longo do cuidado.'],
  },
};

export const services = [
  { title: 'Consulta neurológica', text: 'Uma avaliação que reúne sua história de saúde, suas queixas e o exame neurológico para orientar os próximos passos.', tags: 'Avaliação clínica · Acompanhamento' },
  { title: 'Doenças neuromusculares', text: 'Atenção às condições que afetam os nervos, os músculos e a comunicação entre eles, com uma avaliação individualizada.', tags: 'Nervos periféricos · Músculos' },
  { title: 'Eletroneuromiografia', text: 'Exame de neurofisiologia clínica que auxilia a investigação de alterações dos nervos e músculos, conforme a indicação médica.', tags: 'Neurofisiologia clínica · Investigação' },
];
export const steps = [
  { title: 'Sua história vem primeiro', text: 'Conte como os sintomas começaram e o que mudou na sua rotina. Exames anteriores, receitas e relatórios ajudam a compor essa história.' },
  { title: 'Avaliação com atenção', text: 'A conversa e o exame neurológico orientam a avaliação. A necessidade de exames complementares é definida para cada caso.' },
  { title: 'Clareza para seguir', text: 'As orientações e a necessidade de acompanhamento são discutidas a partir da avaliação, com espaço para esclarecer suas dúvidas.' },
];
export const faq = [
  { question: 'Como agendar uma consulta?', answer: 'Fale com a equipe pelo WhatsApp (11) 93407-2227. A recepção informa horários disponíveis, valores e as orientações para o seu atendimento.' },
  { question: 'O que levar na primeira consulta?', answer: 'Leve seus exames anteriores, receitas, relatórios médicos e uma lista dos medicamentos em uso. Anote quando os sintomas começaram e as dúvidas que deseja conversar com o médico. Se precisar, venha com alguém que conheça sua história.' },
  { question: 'O atendimento é presencial?', answer: 'Esta página direciona para o atendimento presencial em Jundiaí, na Rua Paulino Corado, 20, sala 105, Jardim Santa Teresa. Confirme com a recepção a modalidade adequada e a disponibilidade antes de se deslocar.' },
  { question: 'Como agendar a eletroneuromiografia?', answer: 'Entre em contato com a equipe pelo WhatsApp e informe o exame solicitado. A recepção orienta sobre agendamento e preparo conforme o pedido médico.' },
  { question: 'Como funciona o retorno?', answer: 'A necessidade de retorno e de exames complementares é definida pelo médico conforme a avaliação. Para organizar o acompanhamento, fale com a recepção da clínica.' },
  { question: 'Quais são os valores e formas de atendimento?', answer: 'A recepção informa os valores, as formas de pagamento e as condições de atendimento atualizadas. Consulte a equipe antes de agendar.' },
];
