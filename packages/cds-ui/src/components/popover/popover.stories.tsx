import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import Popover from './popover';

const meta: Meta<typeof Popover> = {
  title: 'Components/Popover',
  component: Popover,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Popover>;

const DefaultPopoverStory = () => {
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button ref={anchorRef} onClick={() => setOpen(true)}>
        기준 요소
      </button>
      <Popover open={open} anchorRef={anchorRef} offset={{ x: -16, y: -16 }}>
        <div style={boxStyle}>
          <p>팝오버 내용</p>
          <button onClick={() => setOpen(false)}>닫기</button>
        </div>
      </Popover>
    </>
  );
};

export const Default: Story = {
  render: () => <DefaultPopoverStory />,
};

const boxStyle = {
  padding: '1.6rem',
  borderRadius: '1.2rem',
  background: 'white',
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
};
