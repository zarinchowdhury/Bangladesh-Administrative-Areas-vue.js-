<template>
  <nav class="breadcrumb-container">
    <router-link to="/divisions" class="crumb-link">Divisions</router-link>
    <slot></slot>
  </nav>
</template>

<style scoped>
.breadcrumb-container {
  background-color: #eaedf1;
  padding: 10px 20px;
  border-radius: 4px;
  font-size: 0.9rem;
  color: #718096;
  margin-bottom: 24px;
  text-align: center; /* Centers text inside the bar */
}
</style>