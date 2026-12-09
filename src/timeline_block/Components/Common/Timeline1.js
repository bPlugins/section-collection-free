import React from "react";
import BallSvg from "../Compos/BallSvg";
import RichText, { clean } from "../../../utils/RichTextLite";
import { updateData } from "../../../../../bpl-tools/utils/functions";
import { __ } from "@wordpress/i18n";
import { safeHref } from '../../../utils/security';

const hasLink = ( u ) => { const v = String( u || "" ).trim(); return !! v && v !== "#" && ! /^https?:\/\/?$/i.test( v ); };

const Timeline1 = ({ attributes, setAttributes, from }) => {
  const { timeline, options } = attributes || {};
  return (
    <div className="main-cont">
      <div className="plugin-cont">
        <div className="plugin">
          <div className=" text-cont">
            {/* insider content*/}
            <div className="left-part">
              {/*left part*/}
              {from === "server" ? (
                <>
                  <RichText
                    tagName="h4"
                    className="header"
                    value={timeline.header}
                    onChange={(value) =>
                      setAttributes({
                        timeline: updateData(timeline, value, "header"),
                      })
                    }
                    placeholder={__("Title...")}
                  />
                  {options.button.status && (
                    <a
                      className="link"
                      target={options.button.isNewTab ? `_blank` : "_self"}
                      href={ safeHref( timeline.button.link ) }
                    >
                      <button type="button" className="btn">
                        {timeline.button.title}
                      </button>
                    </a>
                  )}
                  {/* left side card  */}
                  <div className=" left-cards-cont">
                    {timeline.leftContent.cards.map((card, index) => (
                      <div className="left-card" key={index}>
                        <div className="card-text-cont">
                          <RichText
                            tagName="h4"
                            className="card-title"
                            value={card.title}
                            onChange={(value) =>
                              setAttributes({
                                timeline: updateData(
                                  timeline,
                                  value,
                                  "leftContent",
                                  "cards",
                                  index,
                                  "title"
                                ),
                              })
                            }
                            placeholder={__("card title...")}
                          />
                          <RichText
                            tagName="p"
                            value={card.description}
                            onChange={(value) =>
                              setAttributes({
                                timeline: updateData(
                                  timeline,
                                  value,
                                  "leftContent",
                                  "cards",
                                  index,
                                  "description"
                                ),
                              })
                            }
                            placeholder={__("card title...")}
                          />
                        </div>
                        <BallSvg />
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h4 className="header" dangerouslySetInnerHTML={{ __html: clean( timeline.header ) }} />
                  {/* 2.0.15: the button ignored its link and its show/hide setting on the page */}
                  {options.button.status && ( hasLink( timeline.button.link )
                    ? <a className="link btn" href={ safeHref( timeline.button.link ) } target={ options.button.isNewTab ? "_blank" : undefined } rel={ options.button.isNewTab ? "noopener noreferrer" : undefined } dangerouslySetInnerHTML={{ __html: clean( timeline.button.title ) }} />
                    : <span className="btn" dangerouslySetInnerHTML={{ __html: clean( timeline.button.title ) }} /> )}
                  {/* left side card  */}
                  <div className=" left-cards-cont">
                    {timeline.leftContent.cards.map((card, index) => (
                      <div className="left-card" key={index}>
                        <div className="card-text-cont">
                          <h4 className="card-title" dangerouslySetInnerHTML={{ __html: clean( card.title ) }} />
                          <p dangerouslySetInnerHTML={{ __html: clean( card.description ) }} />
                        </div>
                        <BallSvg />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
            {/*------------------------ right part --------------------*/}
            <div className="right-part">
              <ul className="lists-cont dashed-line">
                {timeline.timelines.map((tl, index) => (
                  <li className="list" key={index}>
                    <div className="timeline-serial">
                      {index < 9 ? `0${index + 1}` : `${index + 1}`}
                    </div>
                    <div className="timeline-text">
                      {from === "server" ? (
                        <>
                          <RichText
                            tagName="h6"
                            className="title"
                            value={tl.title}
                            onChange={(value) =>
                              setAttributes({
                                timeline: updateData(
                                  timeline,
                                  value,
                                  "timelines",
                                  index,
                                  "title"
                                ),
                              })
                            }
                            placeholder={__("title...")}
                          />
                          <RichText
                            className="description"
                            tagName="p"
                            value={tl.description}
                            onChange={(value) =>
                              setAttributes({
                                timeline: updateData(
                                  timeline,
                                  value,
                                  "timelines",
                                  index,
                                  "description"
                                ),
                              })
                            }
                            placeholder={__("description...")}
                          />
                        </>
                      ) : (
                        <>
                          <h6 className="title" dangerouslySetInnerHTML={{ __html: clean( tl.title ) }} />
                          <p className="description" dangerouslySetInnerHTML={{ __html: clean( tl.description ) }} />
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline1;
