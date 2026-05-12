/**
 * Content Script that injects and overrides DOM input element value setters.
 * Modern frameworks (React, Vue) subscribe to event bindings and will
 * clear inputs populated by traditional programmatic El.value = x setters.
 * This script overrides the element descriptors and forces event dispatches.
 */

function forceUpdateReactState(inputEl, value) {
    // 1. Identify Prototype based on input tag type
    const prototype = inputEl instanceof HTMLTextAreaElement 
        ? HTMLTextAreaElement.prototype 
        : HTMLInputElement.prototype;
        
    // 2. Fetch the native property setter descriptor
    const descriptor = Object.getOwnPropertyDescriptor(prototype, 'value');
    
    if (descriptor && descriptor.set) {
        // Force invoke the native setter bypassed by Virtual DOM interceptors
        descriptor.set.call(inputEl, value);
    } else {
        // Fallback for simple elements
        inputEl.value = value;
    }
    
    // 3. Dispatch sequential change events to trigger Framework event bindings
    inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    inputEl.dispatchEvent(new Event('change', { bubbles: true }));
    inputEl.dispatchEvent(new Event('blur', { bubbles: true }));
    
    console.log(`[CareerScout] Synchronized reactive input state for: #${inputEl.id || inputEl.name}`);
}

// Example usage to auto-fill job fields
function runAutoFillDemo() {
    console.log("[CareerScout] Initializing Auto-Fill routine...");
    
    // Auto-targeting standard job application inputs
    const fullNameInput = document.querySelector('input[name*="name"], input[id*="name"]');
    const emailInput = document.querySelector('input[type="email"], input[name*="email"]');
    
    if (fullNameInput) {
        forceUpdateReactState(fullNameInput, "Cheng Yang");
    }
    
    if (emailInput) {
        forceUpdateReactState(emailInput, "cyang8319@gmail.com");
    }
}

// Run fill when page is idle
if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(runAutoFillDemo, 1000);
} else {
    window.addEventListener("DOMContentLoaded", runAutoFillDemo);
}
