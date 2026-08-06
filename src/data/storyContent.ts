export interface StorySegment {
  id: string;
  type: 'text' | 'image' | 'mixed';
  content?: string;
  imageUrl?: string;
}

export const storyContent: StorySegment[] = [
  {
    id: 'intro-1',
    type: 'text',
    content: 'Có những ngày dường như chỉ là một ngày bình thường...',
  },
  {
    id: 'intro-2',
    type: 'text',
    content: 'Nhưng đối với mình, hôm nay là một ngày vô cùng đặc biệt.',
  },
  {
    id: 'memory-1',
    type: 'mixed',
    content: 'Nhớ lại những lúc chúng ta cùng nhau cười đùa, chia sẻ những khoảnh khắc tuyệt vời nhất.',
    imageUrl: '/images/2aOboQpSt6l4kjcF197K9COmIQ5PyfBnlJASvDzE.jpg',
  },
  {
    id: 'memory-2',
    type: 'mixed',
    content: 'Mỗi kỷ niệm đều giống như một mảnh ghép lấp lánh trong bức tranh cuộc sống.',
    imageUrl: '/images/2aOboQpSt7Txegnuqh1rqnq5Ay9S7OohMDB03pUe.jpg',
  },
  {
    id: 'memory-3',
    type: 'mixed',
    content: 'Từ những chuyến đi xa cho đến những buổi chiều lượn lờ phố xá...',
    imageUrl: '/images/2aOboQpStDAUd740ROMJVJCZmrR718Nkk3zBXOzI.jpg',
  },
  {
    id: 'memory-4',
    type: 'mixed',
    content: 'Mọi thứ đều trở nên có ý nghĩa hơn vì có cậu ở đó.',
    imageUrl: '/images/2aOboQpStFXkCisiVgfGaJ4YKn4rCEJzltYA7tVw.jpg',
  },
  {
    id: 'memory-5',
    type: 'mixed',
    content: 'Đã có những lúc buồn bã, mệt mỏi...',
    imageUrl: '/images/2aOboQpStgo8DNktIhJbw0HLzXFuF7ibP6ZSdTcm.jpg',
  },
  {
    id: 'memory-6',
    type: 'mixed',
    content: 'Nhưng chúng ta vẫn luôn sát cánh bên nhau, bước qua những ngày giông bão.',
    imageUrl: '/images/2aOboQpSth4G14khB2Y7sXBEvKPsMAeFthBX9ppo.jpg',
  },
  {
    id: 'memory-7',
    type: 'mixed',
    content: 'Dù cho thời gian có trôi đi, mọi thứ có thay đổi...',
    imageUrl: '/images/2aOboQpSudKiaAdY2D6sGGR7yPuixFOu4wLpocnA.jpg',
  },
  {
    id: 'memory-8',
    type: 'mixed',
    content: 'Những hình ảnh này sẽ mãi là hành trang vô giá.',
    imageUrl: '/images/2aOboQpSuiGx53oJft3tp2K5ONrmOMlHOCHlxjxA.jpg',
  },
  {
    id: 'memory-9',
    type: 'mixed',
    content: 'Nụ cười của cậu chính là điều rực rỡ nhất trong những khung hình.',
    imageUrl: '/images/2aOboQpSujoFsox7JG7vFlfmMounUQIsS1KW8TbM.jpg',
  },
  {
    id: 'memory-10',
    type: 'mixed',
    content: 'Hãy luôn giữ lấy nụ cười ấy nhé.',
    imageUrl: '/images/2aOboQpSt6l4kjcF197K9COmIQ5PyfBnlJASvDzE.jpg',
  },
  {
    id: 'memory-11',
    type: 'mixed',
    content: 'Cảm ơn cậu vì đã luôn chân thành và ấm áp như thế.',
    imageUrl: '/images/2aOboQpSt7Txegnuqh1rqnq5Ay9S7OohMDB03pUe.jpg',
  },
  {
    id: 'memory-12',
    type: 'mixed',
    content: 'Cảm ơn vì đã trở thành một phần thanh xuân của mình.',
    imageUrl: '/images/2aOboQpStDAUd740ROMJVJCZmrR718Nkk3zBXOzI.jpg',
  },
  {
    id: 'memory-13',
    type: 'mixed',
    content: 'Cùng nhau tạo thêm thật nhiều kỷ niệm đẹp nữa nhé!',
    imageUrl: '/images/2aOboQpStFXkCisiVgfGaJ4YKn4rCEJzltYA7tVw.jpg',
  },
  {
    id: 'wish-1',
    type: 'text',
    content: 'Chúc cậu một tuổi mới thật rực rỡ, thành công và an yên.',
  },
  {
    id: 'wish-2',
    type: 'text',
    content: 'Happy Birthday to you!',
  }
];
