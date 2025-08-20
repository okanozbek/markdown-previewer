import { useDispatch } from 'react-redux';
import './style.scss';
import {
  enterText,
  showHelp,
  useSelectHelp,
  useSelectText,
} from '../../redux/markdownPreviewSlice';
import { marked } from 'marked';
import { BsQuestionCircle } from 'react-icons/bs';

const MarkdownPreviewer = () => {
  const dispatch = useDispatch();
  const textCurrent = useSelectText();
  const isShowingHelp = useSelectHelp();

  const parsedText = marked(textCurrent, { sanitize: true });
  const processedText = { __html: parsedText };
  return (
    <>
      <div className="container markdown-previewer">
        <div className='markdown-previewer__header'>
          <h2 className='markdown-previewer__title'>Markdown Previewer</h2>
          <BsQuestionCircle size={16} className="markdown-previewer__help-button" onClick={() => dispatch(showHelp()) } />
        </div>
        <div className='markdown-previewer__body'>
          <textarea
            className="editor"
            value={textCurrent}
            onChange={(e) => dispatch(enterText(e.target.value))}
            placeholder="Type your markdown here..."
            resize="none"
            rows={40}
            readOnly={isShowingHelp}
          />
          <div className="preview" dangerouslySetInnerHTML={processedText} />
        </div>
      </div>
    </>
  );
};

export default MarkdownPreviewer;
