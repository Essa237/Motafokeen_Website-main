import React from "react";

const sections = [
  {
    id: 1,
    img: "/I-1.png",
    content: [
      {
        title: "تأسيس المدرسة",
        desc: `تأَسَّسَت مدرسةُ المُتفَوِّقينَ الأولى في حمص عام 1999، ومُنذُ ذلك الحين وهي تَفخَرُ بتخريجِ أجيال من الطلّابِ المُتَميِّزين الذين يُساهِمون في بناء مُجتمَعهِم ووطنهم
حصل طُلّابُنا على العديد من المراكز المُتقدِّمة في المُسابقات العلميَّة والأولمبياد`,
      },
    ],
  },
  {
    id: 2,
    img: "/I-2.png",
    content: [
      {
        title: "رؤيتنا",
        desc: `أن نكون المدرسة الرائدة في التعليم المُتميّز والابتكار التربويّ في المنطقة`,
      },
      {
        title: "رسالتنا",
        desc: `تَقديم تعليم مُتميِّز يُساعِد الطلاب على تحقيقِ إمكاناتهم الكاملة وإعدادهم لمستقبل مشرقٍ`,
      },
      {
        title: "قِيَمنا",
        desc: `التميز، الإبداع، الاحترام، المسؤولية، والعمل الجماعيّ هي أساس نهجِنا التعليميّ`,
      },
    ],
  },
  {
    id: 3,
    img: "/I-3.png",
    content: [
      {
        title: "مَنهَجُنا التَّعليميّ",
        desc: `نُقَدِّمُ برامج تعليميّة وفقَ خُطَّةِ وزارة التّربية السُّوريَّة من خلال كادر محترف من المُدَرِّسين، يجمع بين الخبرة والشّغف
نستخدم أحدث التّقنيّات وأساليب التّدريس المُبتكَرة لِضمان تجربة تعليميّة فريدة ومُواكِبَة للعَصرِ`,
      },
    ],
  },
  {
    id: 4,
    img: "/I-4.png",
    content: [
      {
        title: "مَرافِقُنا الدِّراسيَّة",
        desc: `يضُمُّ حَرمُنا المَدرَسِيُّ مَرافِقَ حديثة مُصمَّمة لخدمة الطُّلّاب وتنمية مهاراتهم، وتَشمَلُ: قاعات دراسيّة مُجَهَّزة بأحدث التّقنيّات، ومختبرات علميّة مُتكامِلة، وقاعة للموسيقى والفنون، ومكتبة غنيّة بالمصادر التّعليميّة`,
      },
    ],
  },
];

const Info = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      {sections.map((sec, index) => {
        const isEven = index % 2 === 0;
        return (
          <div
            key={sec.id}
            className={`flex flex-col md:flex-row ${
              isEven ? "md:flex-row-reverse" : ""
            } bg-white rounded-4xl shadow-md border border-[var(--color-secondary)] overflow-hidden`}
          >
            {/* Image */}
            <div className="md:w-1/2">
              <img
                src={sec.img}
                alt="school info"
                className="w-full h-56 sm:h-72 md:h-full object-cover"
              />
            </div>

            {/* Text content */}
            <div className="md:w-1/2 p-6 sm:p-8 text-right flex flex-col justify-center gap-6">
              {sec.content.map((c, i) => (
                <div key={i}>
                  <h3 className="tajawal-bold text-lg sm:text-xl md:text-2xl mb-2 text-black">
                    {c.title}
                  </h3>
                  <p className="tajawal-regular text-sm sm:text-base md:text-lg text-[var(--color-text)] leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Info;
