<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-avatar class="q-mr-sm">
          <img src="../assets/kdj_logo.svg" alt="KDJ" />
        </q-avatar>
        <q-toolbar-title>KDJ Barcode Generator</q-toolbar-title>
      </q-toolbar>
    </q-header>
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script>
export default {
  name: 'Layout'
}
</script>
