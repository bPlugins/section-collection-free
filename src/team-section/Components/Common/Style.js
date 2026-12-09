import {
  deskBreakpoint,
  mobileBreakpoint,
  tabBreakpoint,
} from "../../../../../bpl-tools/utils/data";
import { getBorderCSS, getBoxCSS, getShadowCSS } from "../../../../../bpl-tools/utils/getCSS";
import { getTypoCSS } from "../../../utils/localFonts";
import { getGradientCSS } from "../../utils/functions";
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ({ attributes: rawAttributes, id }) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
  const { styleSl, styles } = attributes;
  const { heading, items, container } = styles || {};
  const { badge, title, subTitle, description, highlightTitle } = heading || {};
  const { icon } = badge || {};
  const { name, role, linkArrowIcon, infoBox, socialLinks, image, cardBg } =
    items || {};
  const { shadow, hoverShadow } = cardBg || {};

  // Style Default
  const mainSl = `#${id}`;
  const teamDefaulStyletSl = `${mainSl} .team-section.${styleSl}`;
  const bgBodySl = `${teamDefaulStyletSl} .bg-body-tertiary`;
  const sectionSpaceSl = `${bgBodySl} .section-space-md-bottom`;
  const headingContainerSl = `${sectionSpaceSl} .container`;
  const headingRowSl = `${headingContainerSl} .row`;
  const headingColSl = `${headingRowSl} .col-lg-8`;
  const headingTextAlignSl = `${headingColSl} .text-center`;
  const headingBtnSl = `${headingTextAlignSl} .btn`;
  const headingBtnFSSl = `${headingBtnSl} .fs-20`;
  const headingBtnSubtitleSl = `${headingBtnSl} .subtitleText`;
  const headingTitleSl = `${headingTextAlignSl} .title`;
  const itemContainerSl = `${bgBodySl} .container`;
  const itemRowSl = `${itemContainerSl} .row`;
  const itemColSl = `${itemRowSl} .col-sm-6`;
  const itemTeamMemberSl = `${itemColSl} .team-member-1`;
  const itemTeamMemberRoundedSl = `${itemTeamMemberSl} .rounded`;
  const itemTeamMemberImgSl = `${itemTeamMemberRoundedSl} img`;
  const itemTeamMemberContentSl = `${itemTeamMemberSl} .team-member-1__content`;
  const itemTeamMemberContentBgSl = `${itemTeamMemberContentSl} .bg-light-subtle`;
  const itemTeamMemberContentFlexSl = `${itemTeamMemberContentBgSl} .flex-grow-1`;
  const itemTeamMemberNameSl = `${itemTeamMemberContentFlexSl} .name`;
  const itemTeamMemberRoleSl = `${itemTeamMemberContentFlexSl} .role`;
  const itemTeamMemberIconFlexSl = `${itemTeamMemberContentBgSl} .flex-shrink-0`;
  const itemTeamMemberIconSl = `${itemTeamMemberIconFlexSl} .btn`;
  const itemTeamMemberLinkIconSl = `${itemTeamMemberIconSl} .link-icon`;

  // Style One
  const teamOneStyletSl = `${mainSl} .team-section.${styleSl}`;
  const speakersSectionOneSl = `${teamOneStyletSl} .speakers-section-three`;
  const speakersSectionOneContainerSl = `${speakersSectionOneSl} .container`;
  const secTitleSl = `${speakersSectionOneContainerSl} .sec-title`;
  const secTitleTitleSl = `${secTitleSl} .title`;
  const secTitleTitleH2Sl = `${secTitleSl} h2`;
  const rowSl = `${speakersSectionOneContainerSl} .row`;
  const speakerBlockThreeSl = `${rowSl} .speaker-block-three`;
  const speakerInnerBoxSl = `${speakerBlockThreeSl} .inner-box`;
  const speakerImageBoxSl = `${speakerInnerBoxSl} .image-box`;
  const speakerImageBoxImgSl = `${speakerImageBoxSl} .image`;
  const speakerInfoBoxSl = `${speakerInnerBoxSl} .info-box`;
  const speakerInfoBoxNameSl = `${speakerInfoBoxSl} .name a`;
  const speakerInfoBoxDesignationSl = `${speakerInfoBoxSl} .designation`;
  const speakerInnerBoxSocialBoxSl = `${speakerInnerBoxSl} .social-box`;
  const speakerInnerBoxSocialLinksSl = `${speakerInnerBoxSocialBoxSl} .social-links`;
  // const speakerInnerBoxSocialLinksIconSl = `${speakerInnerBoxSocialLinksSl} .social-icon`;

  // Style Two
  const teamTwoStyletSl = `${mainSl} .team-section.${styleSl}`;
  const sectionTwoSl = `${teamTwoStyletSl} .section`;
  const sectionTwoContainerSl = `${sectionTwoSl} .container`;
  const sectionTitleSl = `${sectionTwoSl} h2`;
  const highlightSecondarySl = `${sectionTwoContainerSl} .highlight_secondary`;
  const descriptionSl = `${sectionTwoContainerSl} .team-description`;
  const rowTwoSl = `${sectionTwoContainerSl} .row`;
  const colTwoSl = `${rowTwoSl} .col-md-4`;
  const teamSl = `${colTwoSl} .team`;
  const teamImgSl = `${teamSl} .team-image`;
  const teamContentSl = `${teamSl} .team-content`;
  const teamNameSl = `${teamContentSl} .team-name`;
  const teamRoleSl = `${teamContentSl} .team-role`;
  const teamTwoRowSl = `${sectionTwoContainerSl} .row`;
  const teamTwoColSl = `${teamTwoRowSl} .col-md-2`;
  const teamTwoSl = `${teamTwoColSl} .team`;
  const teamTwoImgSl = `${teamTwoSl} .team-image`;
  // const teamTwoContentSl = `${teamTwoSl} .team-content`;
  const teamTwoNameTypoSl = `${teamNameSl} h5`;
  // const teamTwoRoleSl = `${teamRoleSl} .team-role`;

  const shadowValue =
    shadow?.map((s) => getShadowCSS(s, "box")).join(", ") || "none";

  const hoverShadowValue =
    hoverShadow?.map((s) => getShadowCSS(s, "box")).join(", ") || "none";

  const imageShadowValue =
    image?.shadow?.map((s) => getShadowCSS(s, "box")).join(", ") || "none";

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `

        ${getTypoCSS("", badge?.typography)?.googleFontLink}
        ${getTypoCSS("", title?.typography)?.googleFontLink}
        ${getTypoCSS("", name?.typography)?.googleFontLink}
        ${getTypoCSS("", role?.typography)?.googleFontLink}
        ${getTypoCSS("", subTitle?.typography)?.googleFontLink}
        ${getTypoCSS("", description?.typography)?.googleFontLink}
        
        ${getTypoCSS(headingBtnSubtitleSl, badge?.typography)?.styles}
        ${getTypoCSS(headingTitleSl, title?.typography)?.styles}
        ${getTypoCSS(itemTeamMemberNameSl, name?.typography)?.styles}
        ${getTypoCSS(itemTeamMemberRoleSl, role?.typography)?.styles}
        ${getTypoCSS(secTitleTitleSl, subTitle?.typography)?.styles}
        ${getTypoCSS(secTitleTitleH2Sl, title?.typography)?.styles}
        ${getTypoCSS(speakerInfoBoxNameSl, name?.typography)?.styles}
        ${getTypoCSS(speakerInfoBoxDesignationSl, role?.typography)?.styles}
        ${getTypoCSS(sectionTitleSl, title?.typography)?.styles}
        ${getTypoCSS(descriptionSl, description?.typography)?.styles}
        ${getTypoCSS(teamRoleSl, role?.typography)?.styles}
        ${getTypoCSS(teamTwoNameTypoSl, name?.typography)?.styles}

        ${speakerImageBoxImgSl}{
          box-shadow: ${imageShadowValue}
        }

        ${itemTeamMemberRoundedSl}{
         border-radius: ${getBoxCSS(image?.borderRadius)} 
        }

        ${itemTeamMemberContentSl} .rounded {
         border-radius :${getBoxCSS(infoBox?.borderRadius)} 
        }

        ${headingRowSl}{
          justify-content: ${items?.alignItems};
        }

        ${teamOneStyletSl} .row{
          justify-content: ${items?.alignItems};
        }

        ${teamNameSl} a h5:hover{
          text-decoration: ${name?.textDecoration};
          text-decoration-thickness: ${name?.underline?.width}px;
          color: ${name?.link?.hover?.color}
        }

        ${teamNameSl} h5{
          color: ${name?.color};
        }

         ${teamNameSl} a h5{
          color: ${name?.link?.normal?.color}
        }

        ${teamRoleSl}{
          color: ${role?.color}
        }

        ${teamTwoNameTypoSl}{
          margin: ${getBoxCSS(name?.margin)};
        }
        /* 2.0.15: the smaller portraits in the second row ignored the name and role colours (they took the theme heading colour) */
        ${teamTwoSl} .team-name h5{
          color: ${name?.color};
        }
        ${teamTwoSl} .team-role{
          color: ${role?.color};
        }

        ${teamRoleSl}{
          margin: ${getBoxCSS(role?.margin)};
        }

        ${sectionTitleSl}{
          margin: ${getBoxCSS(title?.margin)};
          color: ${title?.color};
        }

        ${highlightSecondarySl}{
          color: ${highlightTitle?.color};
        }

        ${descriptionSl}{
          color: ${description?.color};
          margin: ${getBoxCSS(description?.margin)};
        }

        ${speakerInnerBoxSl}:hover .image-box .image{
          border-radius: 0;
        }

        ${speakerInnerBoxSl}{
          box-shadow: ${shadowValue}
        }

        ${speakerInnerBoxSl}:hover{
          box-shadow: ${hoverShadowValue}
        }

        ${sectionTwoSl}{
          background-color: ${container?.bgColor};
          margin: ${getBoxCSS(container?.margin)};
          padding: ${getBoxCSS(container?.padding)};
          border-radius: ${getBoxCSS(container?.borderRadius)};
        }

        ${speakersSectionOneSl}{
          background-color: ${container?.bgColor};
          margin: ${getBoxCSS(container?.margin)};
          padding: ${getBoxCSS(container?.padding)};
          border-radius: ${getBoxCSS(container?.borderRadius)};
        }

        ${secTitleTitleSl}{
          background: ${getGradientCSS(subTitle?.gradient)};
          -webkit-background-clip: text;
          background-clip: text;
          margin: ${getBoxCSS(subTitle?.margin)};
        }

        ${secTitleSl}{
          margin: ${getBoxCSS(title?.margin)};
        }

        ${secTitleTitleH2Sl}{
         color: ${title?.color};
        }

        ${speakerInfoBoxNameSl}{
          color: ${name?.color};
        }

        ${speakerInfoBoxSl} .name{
          margin: ${getBoxCSS(name?.margin)};
        }

        ${speakerInfoBoxDesignationSl}{
          color: ${role?.color};
          margin: ${getBoxCSS(role?.margin)};
        }

        ${speakerInfoBoxSl}{
          background-color: ${infoBox?.bgColor};
        }

        ${speakerInfoBoxSl}:before{
          background-color: ${infoBox?.bgColor};
        } 

        ${speakerInnerBoxSocialLinksSl} li a svg{
          background-color: ${socialLinks?.normal?.bg};
          fill: ${socialLinks?.normal?.color};
        }

        ${speakerInnerBoxSocialLinksSl} li a:hover svg{
          background-color: ${socialLinks?.hover?.bg};
          fill: ${socialLinks?.hover?.color};
        }

        ${speakerImageBoxSl}:before{
          /* 2.0.15: an empty shape image wrote url(), which re-requests the page itself as an image */
          background-image: ${cardBg?.shapeImage ? `url(${cardBg.shapeImage})` : "none"};
        }

        ${speakerInnerBoxSl}{
          background-color: ${cardBg?.color};
        }

        ${speakerImageBoxImgSl}{
          ${getBorderCSS(image?.border)}
          border-radius: 50%;
        }

        ${bgBodySl}{
          background-color: ${container?.bgColor};
          margin: ${getBoxCSS(container?.margin)};
          padding: ${getBoxCSS(container?.padding)};
          border-radius: ${getBoxCSS(container?.borderRadius)};
        }

        ${headingTitleSl}{
          color: ${title?.color};
          margin: ${getBoxCSS(title?.margin)};
        }

        ${itemTeamMemberNameSl}{
          color: ${name?.textColor?.normal?.color};
          margin: ${getBoxCSS(name?.margin)};
        }

        ${itemTeamMemberNameSl}:hover{
          color: ${name?.textColor?.hover?.color};
        }

        ${itemTeamMemberRoleSl}{
          color: ${role?.color};
          margin: ${getBoxCSS(role?.margin)};
        }

        ${headingBtnFSSl}{
          width: ${icon?.size?.desktop}px;
          height: ${icon?.size?.desktop}px;
          font-size: ${icon?.size?.desktop}px;
          color: ${icon?.color};
          fill: ${icon?.color};
          margin-right: ${badge?.badgeIconGap?.desktop}px;
        }

        ${itemTeamMemberIconSl}{
         ${getBorderCSS(linkArrowIcon?.border)}
          background-color: ${linkArrowIcon?.bgColor?.normal?.bg};
          width: ${linkArrowIcon?.iconContainerSize?.desktop}px;
          height: ${linkArrowIcon?.iconContainerSize?.desktop}px;
          border-radius: ${getBoxCSS(linkArrowIcon?.borderRadius)}; 
          margin: ${getBoxCSS(linkArrowIcon?.margin)};
        }

        ${itemTeamMemberIconSl}:hover .link-icon svg{
          color: ${linkArrowIcon?.bgColor?.hover?.color};
          fill: ${linkArrowIcon?.bgColor?.hover?.color};
        }

        ${itemTeamMemberLinkIconSl}{
          color: ${linkArrowIcon?.bgColor?.normal?.color} ;
          fill: ${linkArrowIcon?.bgColor?.normal?.color} ;
        }

        ${itemTeamMemberLinkIconSl}{
          width: ${linkArrowIcon?.size?.desktop}px;
          height: ${linkArrowIcon?.size?.desktop}px;
        }

        ${itemTeamMemberIconSl}:hover {
          background-color: ${linkArrowIcon?.bgColor?.hover?.bg} ;
          border: ${linkArrowIcon?.bgColor?.hover?.bg} ;
         
        }

        ${itemTeamMemberContentBgSl}{
          background-color: ${infoBox?.bgColor};
        }

        ${headingBtnSl}{
          background-color: ${badge?.bgColor?.normal?.bg};
          ${getBorderCSS(badge?.border)}
          color: ${badge?.bgColor?.normal?.color};
          fill: ${badge?.bgColor?.normal?.color};
          padding: ${getBoxCSS(badge?.padding)};
          margin: ${getBoxCSS(badge?.margin)};
          border-radius: ${getBoxCSS(badge?.borderRadius)};
        }

        ${headingBtnSl}:hover{
          background-color: ${badge?.bgColor?.hover?.bg} ;
          color: ${badge?.bgColor?.hover?.color} ;
          fill: ${badge?.bgColor?.hover?.color} ;
        }


        ${deskBreakpoint}{
         ${teamTwoImgSl} .small{
            width: 165px;
            height: 165px;
            object-fit: cover;
          }

          ${teamImgSl} .large{
            width: 360px;
            height: 360px;
            object-fit: cover;
          }

           ${itemTeamMemberImgSl}{
            width: 100%;
            height: 368.77px;
          }
        }
        

        ${tabBreakpoint}{
          ${headingBtnFSSl}{
            width: ${icon?.size?.tablet}px;
            height: ${icon?.size?.tablet}px;
            font-size: ${icon?.size?.tablet}px;
            margin-right: ${badge?.badgeIconGap?.tablet}px;
          }

          ${itemTeamMemberIconSl} {
            width: ${linkArrowIcon?.iconContainerSize?.tablet}px;
            height: ${linkArrowIcon?.iconContainerSize?.tablet}px;
          }

          ${itemTeamMemberLinkIconSl}{
            width: ${linkArrowIcon?.size?.tablet}px;
            height: ${linkArrowIcon?.size?.tablet}px;
          }

         ${teamTwoImgSl} .small{
            width: 220px;
            height: 220px;
            object-fit: cover;
          }

          ${teamImgSl} .large{
            width: 360px;
            height: 360px;
            object-fit: cover;
          }

          ${itemTeamMemberImgSl}{
            width: 100%;
            height: 368.77px;
          }
        }

        ${mobileBreakpoint}{
          ${headingBtnFSSl}{
            width: ${icon?.size?.mobile}px;
            height: ${icon?.size?.mobile}px;
            font-size: ${icon?.size?.mobile}px;
            margin-right: ${badge?.badgeIconGap?.mobile}px;
          }

          ${itemTeamMemberIconSl} {
            width: ${linkArrowIcon?.iconContainerSize?.mobile}px;
            height: ${linkArrowIcon?.iconContainerSize?.mobile}px;
          }

          ${itemTeamMemberLinkIconSl}{
            width: ${linkArrowIcon?.size?.mobile}px;
            height: ${linkArrowIcon?.size?.mobile}px;
          }

          ${teamTwoImgSl} .small{
            width: 120px;
            height: 120px;
            object-fit: cover;
          }

         ${teamImgSl} .large{
            width: 290px;
            height: 290px;
            object-fit: cover;
          }

          ${itemTeamMemberImgSl}{
           width: 100%;
           height: 368.77px;
          }

          ${itemRowSl}{
           padding: 0px 30px 0px 30px;
          }
        }

	`,
      }}
    />
  );
};
export default Style;
