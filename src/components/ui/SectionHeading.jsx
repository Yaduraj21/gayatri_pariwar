import { OrnamentDivider } from '../art/Ornaments';

/**
 * अनुभाग-शीर्षक — tone="dark" गहरी पृष्ठभूमि पर, tone="light" हल्की पृष्ठभूमि पर
 */
export default function SectionHeading({
  kicker,
  title,
  id,
  tone = 'dark',
  ornament = true,
  as: Tag = 'h2',
  className = '',
  titleClassName = '',
  children,
}) {
  const onDark = tone === 'dark';
  return (
    <div className={`text-center ${className}`}>
      {kicker ? (
        <p className={`section-kicker kicker-line ${onDark ? 'text-gold-300' : 'text-saffron-700'}`}>
          {kicker}
        </p>
      ) : null}
      <Tag
        id={id}
        className={`section-title ${onDark ? 'text-gold-gradient heading-shadow-dark' : 'text-maroon-gradient'} ${titleClassName}`}
        style={{ marginTop: 'calc(0.5rem - 0.3em)' }}
      >
        {title}
      </Tag>
      {ornament ? (
        <OrnamentDivider className={`mt-3 ${onDark ? 'text-gold-400' : 'text-gold-600'}`} />
      ) : null}
      {children}
    </div>
  );
}
