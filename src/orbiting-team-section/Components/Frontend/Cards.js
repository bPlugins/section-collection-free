import i18n from '../../../utils/editorText';
import { safeHref, cleanHtml } from '../../../utils/security';
import { cssUrl } from '../../../utils/cssSafe';
export default function GalaxyTeam({
  attributes,
  RichTextComponent,
  setAttributes,
}) {
  const { orbitTeam = {}, teamMembers = [], options = {} } = attributes || {};
  const { tag, title, subTitle, brankMark, brankTitle, brankEst } = orbitTeam;

  return (
    <section className="tsbo_galaxy-section" aria-labelledby="team-title">
      {options.showTag && !RichTextComponent && (
        <span
          className="tsbo_eyebrow"
          dangerouslySetInnerHTML={{ __html: cleanHtml( tag ) }}
        ></span>
      )}
      {options.showTag && RichTextComponent && (
        <RichTextComponent
          tagName="span"
          val={tag}
          onChange={(val) =>
            setAttributes({ orbitTeam: { ...orbitTeam, tag: val } })
          }
          className="tsbo_eyebrow"
          placeholder={ i18n.__( 'Tag', 'section-collection' ) }
        />
      )}
      {options.showTitle && !RichTextComponent && (
        <h2
          className="tsbo_title"
          dangerouslySetInnerHTML={{ __html: cleanHtml( title ) }}
        ></h2>
      )}
      {options.showTitle && RichTextComponent && (
        <RichTextComponent
          tagName="h2"
          val={title}
          onChange={(val) =>
            setAttributes({ orbitTeam: { ...orbitTeam, title: val } })
          }
          className="tsbo_title"
          placeholder={ i18n.__( 'Title', 'section-collection' ) }
        />
      )}
      {options.showSubTitle && !RichTextComponent && (
        <p
          className="tsbo_lede"
          dangerouslySetInnerHTML={{ __html: cleanHtml( subTitle ) }}
        ></p>
      )}
      {options.showSubTitle && RichTextComponent && (
        <RichTextComponent
          tagName="p"
          val={subTitle}
          onChange={(val) =>
            setAttributes({ orbitTeam: { ...orbitTeam, subTitle: val } })
          }
          className="tsbo_lede"
          placeholder={ i18n.__( 'Sub Title', 'section-collection' ) }
        />
      )}

      <div
        className="tsbo_galaxy"
        style={{ "--ring-count": Math.max(1, teamMembers?.length || 1) }}
        role="group"
        aria-label={ i18n.__( 'Team members orbiting around the brand', 'section-collection' ) }
      >
        <div className="tsbo_galaxy__rings" aria-hidden="true">
          {/* teamMembers */}
          {/* <span className="tsbo_halo"></span>
          <span className="tsbo_ring--1"></span>
          <span className="tsbo_ring--2"></span>
          <span className="tsbo_ring--3"></span> */}
          {teamMembers?.map((member, i) => (
            <span key={i} className={`tsbo_ring--${i + 1} tsbo_ring`}></span>
          ))}
        </div>

        <div
          className="tsbo_core"
          aria-hidden="true"
          style={
            options?.uploadImage
              ? {
                  background: `url(${cssUrl(options?.image)}) center/cover no-repeat`,
                }
              : {}
          }
        >
          {!options?.uploadImage && (
            <div>
              {!RichTextComponent && (
                <div
                  className="tsbo_core__mark"
                  dangerouslySetInnerHTML={{ __html: cleanHtml( brankMark ) }}
                ></div>
              )}
              {RichTextComponent && (
                <RichTextComponent
                  tagName="div"
                  val={brankMark}
                  onChange={(val) =>
                    setAttributes({
                      orbitTeam: { ...orbitTeam, brankMark: val },
                    })
                  }
                  className="tsbo_core__mark"
                  placeholder={ i18n.__( 'Mark', 'section-collection' ) }
                />
              )}
              {!RichTextComponent && (
                <div
                  className="tsbo_core__title"
                  dangerouslySetInnerHTML={{ __html: cleanHtml( brankTitle ) }}
                ></div>
              )}
              {RichTextComponent && (
                <RichTextComponent
                  tagName="div"
                  val={brankTitle}
                  onChange={(val) =>
                    setAttributes({
                      orbitTeam: { ...orbitTeam, brankTitle: val },
                    })
                  }
                  className="tsbo_core__title"
                  placeholder={ i18n.__( 'Title', 'section-collection' ) }
                />
              )}
              {!RichTextComponent && (
                <div
                  className="tsbo_core__sub"
                  dangerouslySetInnerHTML={{ __html: cleanHtml( brankEst ) }}
                ></div>
              )}
              {RichTextComponent && (
                <RichTextComponent
                  tagName="div"
                  val={brankEst}
                  onChange={(val) =>
                    setAttributes({
                      orbitTeam: { ...orbitTeam, brankEst: val },
                    })
                  }
                  className="tsbo_core__sub"
                  placeholder={ i18n.__( 'Est.', 'section-collection' ) }
                />
              )}
            </div>
          )}
        </div>

        {teamMembers?.map((orbitObj, i) => {
          const orbitKey = Object.keys(orbitObj)[0];
          const members = orbitObj[orbitKey] || [];

          return (
            <ul
              key={`${i}-${JSON.stringify(members)}`}
              className={`tsbo_orbit tsbo_orbit--${i + 1}`}
              style={{ "--total": members.length }}
            >
              {members.map((member, j) => (
                <li className="tsbo_star" key={j} style={{ "--seat": j }}>
                  <div className="tsbo_star__upright">
                    <div className="tsbo_star__inner">
                      <a
                        href={ safeHref( member.link || "#" ) }
                        aria-label={member.name}
                        target={options.linkOpen ? "_blank" : "_self"}
                        rel="noreferrer"
                      >
                        <img src={member.img} alt="" />
                        <span className="tsbo_name">{member.name}</span>
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          );
        })}
      </div>
    </section>
  );
}
