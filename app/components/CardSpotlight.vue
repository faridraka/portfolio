<script setup lang="ts">
import gsap from "gsap";

interface Props {
  color?: string;
  size?: number;
}

const props = withDefaults(defineProps<Props>(), {
  color: "rgba(255, 255, 255, 0.15)",
  size: 320,
});

const root = useTemplateRef<HTMLElement>("root");
const glow = useTemplateRef<HTMLElement>("glow");

let cleanup: (() => void) | undefined;

onMounted(() => {
  const surface = root.value;
  const dot = glow.value;
  if (!surface || !dot) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const followDuration = reduced ? 0 : 0.4;

  const xTo = gsap.quickTo(dot, "x", {
    duration: followDuration,
    ease: "power3.out",
  });
  const yTo = gsap.quickTo(dot, "y", {
    duration: followDuration,
    ease: "power3.out",
  });
  const fadeTo = gsap.quickTo(dot, "opacity", {
    duration: reduced ? 0 : 0.3,
    ease: "power2.out",
  });

  const place = (clientX: number, clientY: number) => {
    const rect = surface.getBoundingClientRect();
    return {
      x: clientX - rect.left - props.size / 2,
      y: clientY - rect.top - props.size / 2,
    };
  };

  const onEnter = (event: PointerEvent) => {
    const { x, y } = place(event.clientX, event.clientY);
    gsap.set(dot, { x, y });
    fadeTo(1);
  };

  const onMove = (event: PointerEvent) => {
    const { x, y } = place(event.clientX, event.clientY);
    xTo(x);
    yTo(y);
  };

  const onLeave = () => fadeTo(0);

  surface.addEventListener("pointerenter", onEnter);
  surface.addEventListener("pointermove", onMove);
  surface.addEventListener("pointerleave", onLeave);
  surface.addEventListener("pointercancel", onLeave);

  cleanup = () => {
    surface.removeEventListener("pointerenter", onEnter);
    surface.removeEventListener("pointermove", onMove);
    surface.removeEventListener("pointerleave", onLeave);
    surface.removeEventListener("pointercancel", onLeave);
    gsap.killTweensOf(dot);
  };
});

onBeforeUnmount(() => cleanup?.());
</script>

<template>
  <div ref="root" class="relative">
    <div
      ref="glow"
      aria-hidden="true"
      class="pointer-events-none absolute top-0 left-0 z-10 rounded-full opacity-0"
      :style="{
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
      }"
    />
    <slot />
  </div>
</template>
