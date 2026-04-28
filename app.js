// Main app logic: render posts, create/edit/delete posts and comments
(function(){
  const postsList = document.getElementById('posts-list');
  const postForm = document.getElementById('post-form');
  const titleInput = document.getElementById('post-title');
  const bodyInput = document.getElementById('post-body');
  const template = document.getElementById('post-template');

  function render(){
    postsList.innerHTML = '';
    const posts = MockDB.getPosts();
    posts.forEach(post => {
      const node = template.content.cloneNode(true);
      const li = node.querySelector('li');
      const title = node.querySelector('.post-title');
      const body = node.querySelector('.post-body');
      const actions = node.querySelectorAll('[data-action]');
      const commentsList = node.querySelector('.comments-list');
      const commentForm = node.querySelector('.comment-form');

      li.dataset.id = post.id;
      title.textContent = post.title;
      body.textContent = post.body;

      actions.forEach(btn => {
        btn.addEventListener('click', ()=>{
          const action = btn.dataset.action;
          if(action === 'edit'){
            titleInput.value = post.title;
            bodyInput.value = post.body;
            titleInput.focus();
            // naive edit: create updated on submit by deleting old and creating new
            MockDB.deletePost(post.id);
            render();
          }else if(action === 'delete'){
            MockDB.deletePost(post.id);
            render();
          }
        });
      });

      (post.comments||[]).forEach(c=>{
        const li = document.createElement('li');
        li.className = 'comment';
        li.innerHTML = `<strong>${escapeHtml(c.author)}</strong> <small>—</small> <span>${escapeHtml(c.body)}</span> <button data-cid="${c.id}">Delete</button>`;
        const del = li.querySelector('button');
        del.addEventListener('click', ()=>{
          MockDB.deleteComment(post.id, c.id);
          render();
        });
        commentsList.appendChild(li);
      });

      commentForm.addEventListener('submit', e=>{
        e.preventDefault();
        const author = commentForm.querySelector('.comment-author').value.trim();
        const body = commentForm.querySelector('.comment-body').value.trim();
        if(!author || !body) return;
        MockDB.createComment(post.id, { author, body });
        render();
      });

      postsList.appendChild(node);
    });
  }

  postForm.addEventListener('submit', e=>{
    e.preventDefault();
    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();
    if(!title || !body) return;
    MockDB.createPost({ title, body });
    titleInput.value = '';
    bodyInput.value = '';
    render();
  });

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;" }[c]));
  }

  render();
})();


