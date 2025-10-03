import Comment from './Comment';
const commentsData = [
  {
    id: 1,
    name: 'Roy',
    text: 'lorem what is this.',
    replies: [
      { id: 2, name: 'Dwayne', text: 'lorem what is this.', replies: [] },
      { id: 3, name: 'Rock', text: 'lorem what is this.', replies: [] },
      { id: 4, name: 'Bruce', text: 'lorem what is this.', replies: [] },
    ],
  },
  {
    id: 5,
    name: 'Maxx',
    text: 'lorem what is this.',
    replies: [
      { id: 6, name: 'Kate', text: 'lorem what is this.', replies: [] },
      {
        id: 7,
        name: 'Sam',
        text: 'lorem what is this.',
        replies: [
          { id: 8, name: 'Dexter', text: 'lorem what is this.', replies: [] },
          { id: 9, name: 'Sheldon', text: 'lorem what is this.', replies: [] },
          { id: 10, name: 'Joe', text: 'lorem what is this.', replies: [] },
        ],
      },
      { id: 11, name: 'Chris', text: 'lorem what is this.', replies: [] },
    ],
  },
  { id: 12, name: 'Max', text: 'lorem what is this.', replies: [] },
  { id: 13, name: 'Evans', text: 'lorem what is this.', replies: [] },
  {
    id: 14,
    name: 'Sojin',
    text: 'lorem what is this.',
    replies: [
      { id: 15, name: 'Brad', text: 'lorem what is this.', replies: [] },
      { id: 16, name: 'Leonardo', text: 'lorem what is this.', replies: [] },
      { id: 17, name: 'Lorem', text: 'lorem what is this.', replies: [] },
    ],
  },
];

const CommentsList = ({ comments }) => {
  return comments.map((comment) => (
    <div>
      <Comment key={comment.id} data={comment} />

      <div className="pl-5 border border-l-black ml-5">
        <CommentsList comments={comment.replies} />
      </div>
    </div>
  ));
};
const CommentsContainer = () => {
  return (
    <div className="m-5 p-2">
      <h1 className="text-2xl font-bold">Comments :</h1>
      <CommentsList comments={commentsData} />
    </div>
  );
};

export default CommentsContainer;
