<template>
  <div id="app" :class="{ 'dark-mode': isDark }">
    <!-- 路由占位符 -->
    <router-view></router-view>
  </div>
</template>

<script>
import { mapState,mapMutations } from 'vuex'
export default {
  name: 'app',
  data(){
    return{
      textcolor: 'red'
    }
  },
  methods: {
    
  },
  computed:{
    ...mapState(['dayOrnight','TextColor','isDark'])
  },
}
</script>
<style scoped>
#app {
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
  background-color: #ffffff;
  color: #1a1a1a;
  transition: background-color 0.25s ease, color 0.25s ease;
}
#app.dark-mode {
  background-color: #121212;
  color: #e5e5e5;
}

</style>
