import EditorSection from '../editor-section/editor-section';
import HeaderSection from '../header-section/header-section';
import MetaSection from '../meta-section/meta-section';

const MemoDetail = () => {
  return (
    <>
      <HeaderSection />
      <MetaSection
        title="기획 경선 정리"
        createAt="2026년 10월 10일 09:44"
        tagList={['개발>프론트엔드', '리서치']}
        tagOnclick={() => {}}
      />
      <EditorSection />
    </>
  );
};

export default MemoDetail;
