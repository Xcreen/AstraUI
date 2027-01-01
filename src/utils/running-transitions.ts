/** Only transitions, because an animation from `className` may never end. jsdom has no getAnimations(). */
export function runningTransitions(element: Element) {
  return element.getAnimations?.().filter((item) => item instanceof CSSTransition) ?? [];
}
