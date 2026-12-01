const CATEGORY_DATA = {
  "quick-filters": {
    title: "Quick Filters",
    type: "placeholder",
  },
  "cell-class": {
    title: "Cell Class & Subclass",
    type: "tree",
    groups: [
      {
        id: "astrocyte",
        label: "Astrocyte",
        subclasses: [
          { id: "Astro", label: "Astro", description: "Astrocyte (Astro)" },
        ],
      },
      {
        id: "immune",
        label: "Immune",
        subclasses: [
          { id: "Adaptive_Immune", label: "Adaptive_Immune", description: "Adaptive Immune Cell" },
          { id: "Micro_PVM", label: "Micro_PVM", description: "Microglia and Perivascular Macrophage" },
        ],
      },
      {
        id: "en",
        label: "Excitatory Neuron (EN)",
        subclasses: [
          { id: "EN_L2-3_IT", label: "EN_L2-3_IT", description: "Layer 2-3 Intratelencephalic Excitatory Neuron" },
          { id: "EN_L3-5_IT_1", label: "EN_L3-5_IT_1", description: "Layer 3-5 Intratelencephalic Excitatory Neuron 1" },
          { id: "EN_L3-5_IT_2", label: "EN_L3-5_IT_2", description: "Layer 3-5 Intratelencephalic Excitatory Neuron 2" },
          { id: "EN_L3-5_IT_3", label: "EN_L3-5_IT_3", description: "Layer 3-5 Intratelencephalic Excitatory Neuron 3" },
          { id: "EN_L5_ET", label: "EN_L5_ET", description: "Layer 5 Extratelencephalic Excitatory Neuron" },
          { id: "EN_L5-6_NP", label: "EN_L5-6_NP", description: "Layer 5-6 Near-Projecting Excitatory Neuron" },
          { id: "EN_L6_CT", label: "EN_L6_CT", description: "Layer 6 Corticothalamic Excitatory Neuron" },
          { id: "EN_L6_IT_1", label: "EN_L6_IT_1", description: "Layer 6 Intratelencephalic Excitatory Neuron 1" },
          { id: "EN_L6_IT_2", label: "EN_L6_IT_2", description: "Layer 6 Intratelencephalic Excitatory Neuron 2" },
          { id: "EN_L6B", label: "EN_L6B", description: "Layer 6B Excitatory Neuron" },
        ],
      },
      {
        id: "in",
        label: "Inhibitory Neuron (IN)",
        subclasses: [
          { id: "IN_CGE_KCNG1", label: "IN_CGE_KCNG1", description: "ADARB2 Inhibitory Neuron" },
          { id: "IN_CGE_LAMP5_RELN", label: "IN_CGE_LAMP5_RELN", description: "Neurogliaform cell (LAMP5 RELN Inhibitory Neuron)" },
          { id: "IN_CGE_VIP", label: "IN_CGE_VIP", description: "VIP Inhibitory Neuron" },
          { id: "IN_LAMP5_LHX6", label: "IN_LAMP5_LHX6", description: "Ivy cell (LAMP5 LHX6 Inhibitory Neuron)" },
          { id: "IN_MGE_PVALB", label: "IN_MGE_PVALB", description: "Basket Cell (PVALB Inhibitory Neuron)" },
          { id: "IN_MGE_PVALB_CHC", label: "IN_MGE_PVALB_CHC", description: "Chandelier Cell (PVALB CHC Inhibitory Neuron)" },
          { id: "IN_MGE_SST", label: "IN_MGE_SST", description: "Martinotti and Non-Martinotti cell (SST Inhibitory Neuron)" },
        ],
      },
      {
        id: "oligo",
        label: "Oligodendrocyte (Oligo)",
        subclasses: [
          { id: "Oligo", label: "Oligo", description: "Oligodendrocyte" },
        ],
      },
      {
        id: "opc",
        label: "Oligodendrocyte Progenitor Cell (OPC)",
        subclasses: [
          { id: "OPC", label: "OPC", description: "Oligodendrocyte Progenitor Cell" },
        ],
      },
      {
        id: "vascular",
        label: "Vascular Cell (Vascular)",
        subclasses: [
          { id: "ENDO", label: "ENDO", description: "Endothelial Cell" },
          { id: "PC", label: "PC", description: "Pericyte" },
          { id: "SMC", label: "SMC", description: "Smooth Muscle Cell" },
          { id: "VLMC", label: "VLMC", description: "Vascular Leptomeningeal Cell" },
        ],
      },
    ],
  },
  gene: {
    title: "Gene",
    type: "placeholder",
  },
  "p-value": {
    title: "P-Value",
    type: "placeholder",
  },
  variant: {
    title: "Variant",
    type: "placeholder",
  },
};

// Tracks checkbox selections per category so switching tabs doesn't lose state.
const selections = {};
// Tracks which tree groups are expanded, per category, so re-rendering doesn't collapse them.
const expandedGroups = {};

const flyout = document.getElementById("flyout");
const overlay = document.getElementById("overlay");
const openBtn = document.getElementById("openFilterBtn");
const closeBtn = document.getElementById("closeBtn");
const closeSecondLevelBtn = document.getElementById("closeSecondLevelBtn");
const navItems = document.querySelectorAll(".nav-item");
const panelTitle = document.getElementById("panelTitle");
const panelBody = document.getElementById("panelBody");
const filterPanel = document.getElementById("filterPanel");

function renderCategory(key) {
  const data = CATEGORY_DATA[key];
  if (!data) return;

  panelTitle.textContent = data.title;
  panelBody.innerHTML = "";

  if (data.type === "checkbox-list") {
    if (!selections[key]) selections[key] = new Set();

    data.options.forEach((option) => {
      const row = document.createElement("label");
      row.className = "checkbox-row";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = selections[key].has(option);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          selections[key].add(option);
        } else {
          selections[key].delete(option);
        }
      });

      const text = document.createElement("span");
      text.textContent = option;

      row.appendChild(checkbox);
      row.appendChild(text);
      panelBody.appendChild(row);
    });
  } else if (data.type === "tree") {
    if (!selections[key]) selections[key] = new Set();
    if (!expandedGroups[key]) expandedGroups[key] = new Set();
    renderTree(key, data.groups);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "placeholder-text";
    placeholder.textContent = `${data.title} options coming soon.`;
    panelBody.appendChild(placeholder);
  }
}

function renderTree(key, groups) {
  const selected = selections[key];
  const expanded = expandedGroups[key];

  groups.forEach((group) => {
    const groupEl = document.createElement("div");
    groupEl.className = "tree-group";

    const header = document.createElement("div");
    header.className = "tree-header";
    header.tabIndex = 0;
    header.setAttribute("role", "button");

    const chevron = document.createElement("span");
    chevron.className = "tree-chevron";
    // Material UI "ChevronRight" icon; rotated 90deg when expanded.
    chevron.innerHTML =
      '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>';

    const groupCheckbox = document.createElement("input");
    groupCheckbox.type = "checkbox";
    groupCheckbox.id = `group-${group.id}`;

    const groupLabel = document.createElement("span");
    groupLabel.className = "tree-label";
    groupLabel.textContent = group.label;

    const badge = document.createElement("span");
    badge.className = "group-badge";

    header.appendChild(chevron);
    header.appendChild(groupCheckbox);
    header.appendChild(groupLabel);
    header.appendChild(badge);
    groupEl.appendChild(header);

    const wrapper = document.createElement("div");
    wrapper.className = "subclass-wrapper";

    const list = document.createElement("div");
    list.className = "subclass-list";

    const setExpanded = (isExpanded) => {
      if (isExpanded) {
        expanded.add(group.id);
      } else {
        expanded.delete(group.id);
      }
      chevron.classList.toggle("expanded", isExpanded);
      wrapper.classList.toggle("expanded", isExpanded);
      header.setAttribute("aria-expanded", String(isExpanded));
      childCheckboxes.forEach((cb) => {
        cb.tabIndex = isExpanded ? 0 : -1;
      });
    };

    const childCheckboxes = [];

    const syncGroupCheckbox = () => {
      const checkedCount = childCheckboxes.filter((cb) => cb.checked).length;
      const isIndeterminate = checkedCount > 0 && checkedCount < childCheckboxes.length;
      groupCheckbox.checked = checkedCount === childCheckboxes.length;
      groupCheckbox.indeterminate = isIndeterminate;
      groupCheckbox.setAttribute("aria-checked", isIndeterminate ? "mixed" : String(groupCheckbox.checked));
      badge.textContent = checkedCount;
      badge.classList.toggle("visible", checkedCount > 0);
    };

    header.addEventListener("click", (e) => {
      if (e.target === groupCheckbox) return;
      setExpanded(!expanded.has(group.id));
    });

    header.addEventListener("keydown", (e) => {
      if (e.target !== header) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setExpanded(!expanded.has(group.id));
      }
    });

    groupCheckbox.addEventListener("change", () => {
      childCheckboxes.forEach((cb) => {
        cb.checked = groupCheckbox.checked;
        if (groupCheckbox.checked) {
          selected.add(cb.dataset.id);
        } else {
          selected.delete(cb.dataset.id);
        }
      });
      if (groupCheckbox.checked) {
        setExpanded(true);
      }
      syncGroupCheckbox();
    });

    group.subclasses.forEach((subclass) => {
      const row = document.createElement("label");
      row.className = "subclass-row";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.id = subclass.id;
      checkbox.checked = selected.has(subclass.id);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          selected.add(subclass.id);
        } else {
          selected.delete(subclass.id);
        }
        syncGroupCheckbox();
      });
      childCheckboxes.push(checkbox);

      const text = document.createElement("span");
      text.className = "subclass-text";

      const name = document.createElement("span");
      name.className = "subclass-name";
      name.textContent = subclass.label.replace(/_/g, " ");

      const desc = document.createElement("span");
      desc.className = "subclass-desc";
      desc.textContent = subclass.description;

      text.appendChild(name);
      text.appendChild(desc);

      row.appendChild(checkbox);
      row.appendChild(text);
      list.appendChild(row);
    });

    syncGroupCheckbox();
    setExpanded(expanded.has(group.id));

    wrapper.appendChild(list);
    groupEl.appendChild(wrapper);

    panelBody.appendChild(groupEl);
  });
}

function setActiveNavItem(key) {
  navItems.forEach((item) => {
    const isActive = item.dataset.category === key;
    item.classList.toggle("active", isActive);
    if (isActive) {
      item.setAttribute("aria-current", "true");
    } else {
      item.removeAttribute("aria-current");
    }
  });
}

function showSecondLevel() {
  filterPanel.classList.add("rendering");
  // Force layout so the width transition animates from 0 instead of
  // jumping straight to its end state in the same paint.
  void filterPanel.offsetWidth;
  filterPanel.classList.add("visible");
}

function hideSecondLevel() {
  if (!filterPanel.classList.contains("rendering")) return;
  filterPanel.classList.remove("visible");
  const handleEnd = (e) => {
    if (e.target !== filterPanel || e.propertyName !== "width") return;
    filterPanel.classList.remove("rendering");
    filterPanel.removeEventListener("transitionend", handleEnd);
  };
  filterPanel.addEventListener("transitionend", handleEnd);
}

function closeSecondLevel() {
  setActiveNavItem(null);
  hideSecondLevel();
  closeBtn.hidden = false;
}

function selectCategory(key) {
  const item = Array.from(navItems).find((el) => el.dataset.category === key);
  if (item && item.classList.contains("active")) {
    closeSecondLevel();
    return;
  }
  setActiveNavItem(key);
  showSecondLevel();
  closeBtn.hidden = true;
  renderCategory(key);
}

closeSecondLevelBtn.addEventListener("click", closeSecondLevel);

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    selectCategory(item.dataset.category);
  });

  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectCategory(item.dataset.category);
    }
  });
});

let lastFocusedElement = null;

function getFocusableElements() {
  return Array.from(
    flyout.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
}

function openFlyout() {
  lastFocusedElement = document.activeElement;
  flyout.classList.add("open");
  overlay.classList.add("visible");
  flyout.setAttribute("aria-hidden", "false");
  closeBtn.focus();
}

function closeFlyout() {
  flyout.classList.remove("open");
  overlay.classList.remove("visible");
  flyout.setAttribute("aria-hidden", "true");
  closeSecondLevel();
  (lastFocusedElement || openBtn).focus();
  lastFocusedElement = null;
}

function handleFocusTrap(e) {
  if (e.key !== "Tab" || !flyout.classList.contains("open")) return;

  const focusable = getFocusableElements();
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

openBtn.addEventListener("click", openFlyout);
closeBtn.addEventListener("click", closeFlyout);
overlay.addEventListener("click", closeFlyout);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && flyout.classList.contains("open")) closeFlyout();
  handleFocusTrap(e);
});
