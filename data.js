// Simple mock data layer with localStorage persistence
(function(window){
  const STORAGE_KEY = 'mock_posts_v1';

  const sample = [
    {
      id: 1,
      title: 'Welcome post',
      body: 'This is a sample post. Edit or delete it to try CRUD operations.',
      comments: [
        { id: 1, author: 'Alice', body: 'Nice starter post!' }
      ]
    }
  ];

  function load(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : sample;
    }catch(e){
      return sample;
    }
  }

  function save(data){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function nextId(items){
    return items.length ? Math.max(...items.map(i=>i.id))+1 : 1;
  }
  
  const movies = [
    {
      title: "spider-man",
      image: "https://example.com",
      Rating: "· 4.5"
    }
  ];

  const container = document.getElementsByClassName('movie-card')
    

  const db = {
    getPosts(){
      return load();
    },

    createPost(post){
      const posts = load();
      const newPost = Object.assign({ id: nextId(posts), comments: [] }, post);
      posts.unshift(newPost);
      save(posts);
      return newPost;
    },

    updatePost(id, changes){
      const posts = load();
      const idx = posts.findIndex(p=>p.id===id);
      if(idx===-1) return null;
      posts[idx] = Object.assign({}, posts[idx], changes);
      save(posts);
      return posts[idx];
    },

    deletePost(id){
      let posts = load();
      posts = posts.filter(p=>p.id!==id);
      save(posts);
      return true;
    },

    createComment(postId, comment){
      const posts = load();
      const post = posts.find(p=>p.id===postId);
      if(!post) return null;
      const cid = post.comments.length ? Math.max(...post.comments.map(c=>c.id))+1 : 1;
      const newComment = Object.assign({ id: cid }, comment);
      post.comments.push(newComment);
      save(posts);
      return newComment;
    },

    deleteComment(postId, commentId){
      const posts = load();
      const post = posts.find(p=>p.id===postId);
      if(!post) return false;
      post.comments = post.comments.filter(c=>c.id!==commentId);
      save(posts);
      return true;
    }
  };

  window.MockDB = db;
})(window);
// Simple mock data layer with localStorage persistence
(function(window){
  const STORAGE_KEY = 'mock_posts_v1';

  const sample = [
    { id: 1, title: 'Welcome', body: 'This is a sample post.', comments: [ { id: 1, author: 'Alice', body: 'Nice post!' } ] }
  ];

  function load(){
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : sample.slice();
  }

  function save(data){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  let posts = load();
  let nextPostId = posts.reduce((m,p)=>Math.max(m,p.id),0) + 1;
  let nextCommentId = posts.flatMap(p=>p.comments||[]).reduce((m,c)=>Math.max(m,c.id),0) + 1;

  function getPosts(){
    return posts.map(p=>JSON.parse(JSON.stringify(p)));
  }

  function createPost({title,body}){
    const p = { id: nextPostId++, title, body, comments: [] };
    posts.unshift(p);
    save(posts);
    return JSON.parse(JSON.stringify(p));
  }

  function updatePost(id, {title,body}){
    const p = posts.find(x=>x.id===id);
    if(!p) throw new Error('Post not found');
    p.title = title;
    p.body = body;
    save(posts);
    return JSON.parse(JSON.stringify(p));
  }

  function deletePost(id){
    const idx = posts.findIndex(x=>x.id===id);
    if(idx===-1) throw new Error('Post not found');
    posts.splice(idx,1);
    save(posts);
  }

  function createComment(postId, {author,body}){
    const p = posts.find(x=>x.id===postId);
    if(!p) throw new Error('Post not found');
    const c = { id: nextCommentId++, author, body };
    p.comments.push(c);
    save(posts);
    return JSON.parse(JSON.stringify(c));
  }

  function updateComment(postId, commentId, {author,body}){
    const p = posts.find(x=>x.id===postId);
    if(!p) throw new Error('Post not found');
    const c = p.comments.find(x=>x.id===commentId);
    if(!c) throw new Error('Comment not found');
    c.author = author;
    c.body = body;
    save(posts);
    return JSON.parse(JSON.stringify(c));
  }

  function deleteComment(postId, commentId){
    const p = posts.find(x=>x.id===postId);
    if(!p) throw new Error('Post not found');
    const idx = p.comments.findIndex(x=>x.id===commentId);
    if(idx===-1) throw new Error('Comment not found');
    p.comments.splice(idx,1);
    save(posts);
  }

  window.MockData = {
    getPosts, createPost, updatePost, deletePost,
    createComment, updateComment, deleteComment
  };
})(window);




