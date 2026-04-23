import type {FC} from 'react';

interface CircleProps {
  cirleNum: number;
};

const Circle: FC<CircleProps> = ({cirleNum}) => {
  return (
    <div className='circle'>
      {cirleNum}
    </div>
  );
};

export default Circle;