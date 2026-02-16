<script setup lang="ts">
import { ref, onMounted } from "vue";

const posts = ref([]);

onMounted(async () => {
  console.log("Attempting to fetch...");
  const response = await fetch("https://lavonne-innovative-katherin.ngrok-free.dev/api/posts");
  const data = await response.json();
  console.log("Data received:", data);
  posts.value = data.data;
});

const newTitle = ref("");
const newBody = ref("");
const editingPostId = ref(null);

const createPost = async () => {
  const payload = {
    post: {
      title: newTitle.value,
      body: newBody.value,
      published: true,
    },
  };

  try {
    const response = await fetch("https://lavonne-innovative-katherin.ngrok-free.dev/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (response.ok) {
      const data = await response.json();
      console.log("Saved", data);
      posts.value.push(data.data);
      newTitle.value = "";
      newBody.value = "";
    } else {
      console.error("Failed to create post");
    }
  } catch (error) {
    console.error("Error creating post:", error);
  }
};

const deletePost = async (id: number) => {
  if (!confirm("Are you sure you want to delete this postt?")) return;

  try {
    const response = await fetch(`https://lavonne-innovative-katherin.ngrok-free.dev/api/posts/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      posts.value = posts.value.filter((p) => p.id !== id);
    }
  } catch (error) {
    console.error("Error deleting post:", error);
  }
};

const startEditing = (post) => {
  editingPostId.value = post.id;
  newTitle.value = post.title;
  newBody.value = post.body;
};

const savePost = async () => {
  if (editingPostId.value) {
    await updatePost();
  } else {
    await createPost();
  }
};

const cancelEdit = () => {
  editingPostId.value = null;
  newTitle.value = "";
  newBody.value = "";
};

const updatePost = async () => {
  const id = editingPostId.value;

  const payload = {
    post: {
      title: newTitle.value,
      body: newBody.value,
    },
  };

  try {
    const response = await fetch(`https://lavonne-innovative-katherin.ngrok-free.dev/api/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = await response.json();

      const index = posts.value.findIndex((p) => p.id === id);
      if (index !== -1) {
        posts.value[index] = data.data;
      }
      cancelEdit();
    }
  } catch (error) {
    console.error("Error updating:", error);
  }
};
</script>

<template>
  <div class="app-container">
    <header class="header">
      <h1 class="title">F1 Blog</h1>
      <p class="subtitle">What you know about F1?</p>
    </header>

    <main class="main-content">
      <section class="form-section">
        <div class="form-card">
          <h2 class="section-title">
            {{ editingPostId ? "Edit Post" : "Create New Post" }}
          </h2>
          <form @submit.prevent="savePost" class="form">
            <div class="form-group">
              <label for="title" class="label">Title</label>
              <input
                id="title"
                v-model="newTitle"
                type="text"
                placeholder="Enter post title"
                class="input"
                required
              />
            </div>
            <div class="form-group">
              <label for="body" class="label">Content</label>
              <textarea
                id="body"
                v-model="newBody"
                placeholder="Write your post content here..."
                class="textarea"
                required
              ></textarea>
            </div>
            <div class="button-group">
              <button type="submit" class="btn btn-primary">
                {{ editingPostId ? "Update Post" : "Publish Post" }}
              </button>
              <button
                v-if="editingPostId"
                type="button"
                @click="cancelEdit"
                class="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </section>

      <section class="posts-section">
        <h2 class="section-title">Posts</h2>
        <div v-if="posts.length === 0" class="empty-state">
          <p>No posts yet. Create one to get started!</p>
        </div>
        <div v-else class="posts-grid">
          <article v-for="post in posts" :key="post.id" class="post-card">
            <h3 class="post-title">{{ post.title }}</h3>
            <p class="post-body">{{ post.body }}</p>
            <div class="post-actions">
              <button
                @click="startEditing(post)"
                class="btn btn-secondary btn-sm"
              >
                Edit
              </button>
              <button
                @click="deletePost(post.id)"
                class="btn btn-danger btn-sm"
              >
                Delete
              </button>
            </div>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>
