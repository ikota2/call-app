<script lang="ts">
  import Logo from "../../shared/ui/Logo.svelte";

  const APP_NAME = "Call";
</script>

<div class="home">
  <Logo />
  <h1 class="title">Hello, {APP_NAME}!</h1>
  <p class="subtitle">Video calls, reimagined.</p>
</div>

<style>
  .home {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  .title {
    font-size: 2.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .subtitle {
    color: var(--text-muted);
    font-size: 1.1rem;
  }
</style>
