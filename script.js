/* eslint-disable no-unused-vars */

const animations = {};

function resetElements(tl, selector, props) {
  const els = typeof selector === "string"
    ? document.querySelectorAll(selector)
    : [selector];
  els.forEach((el) => {
    if (el) gsap.set(el, props);
  });
}

function createObserver(callback) {
  return new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callback(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );
}

const observer = createObserver((section) => {
  const id = section.dataset.concept;
  if (animations[id]) animations[id]();
});

document.querySelectorAll(".concept").forEach((section) => {
  observer.observe(section);
});

document.querySelectorAll(".replay-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.closest(".concept").dataset.concept;
    if (animations[id]) animations[id]();
  });
});

/* ── 1. Repository ── */
animations.repository = function repositoryAnim() {
  const svg = document.querySelector("#viz-repository");
  const folder = svg.querySelector("#repo-folder");
  const gitDot = svg.querySelector("#repo-git-dot");
  const remote = svg.querySelector("#repo-remote");
  const link = svg.querySelector("#repo-link");
  const files = svg.querySelectorAll(".repo-file");

  gsap.killTweensOf([folder, gitDot, remote, link, ...files]);

  gsap.set(folder, { scale: 0.8, opacity: 0, transformOrigin: "center" });
  gsap.set(gitDot, { scale: 0, opacity: 0, transformOrigin: "center" });
  gsap.set(remote, { x: 40, opacity: 0 });
  gsap.set(link, { strokeDashoffset: 80, opacity: 0 });
  gsap.set(files, { opacity: 0, y: 8 });

  const tl = gsap.timeline();
  tl.to(folder, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" })
    .to(files, { opacity: 1, y: 0, stagger: 0.12, duration: 0.35 }, "-=0.2")
    .to(gitDot, { scale: 1, opacity: 1, duration: 0.4, ease: "elastic.out(1, 0.5)" }, "-=0.1")
    .to(remote, { x: 0, opacity: 1, duration: 0.5 }, "-=0.1")
    .to(link, { strokeDashoffset: 0, opacity: 1, duration: 0.6 }, "-=0.3");
};

/* ── 2. Clone ── */
animations.clone = function cloneAnim() {
  const svg = document.querySelector("#viz-clone");
  const cloud = svg.querySelector("#clone-cloud");
  const arrow = svg.querySelector("#clone-arrow");
  const laptop = svg.querySelector("#clone-laptop");
  const files = svg.querySelectorAll(".clone-file");

  gsap.killTweensOf([cloud, arrow, laptop, ...files]);

  gsap.set(cloud, { y: -10, opacity: 0 });
  gsap.set(laptop, { scale: 0.85, opacity: 0, transformOrigin: "center bottom" });
  gsap.set(arrow, { opacity: 0 });
  gsap.set(files, { opacity: 0, y: -30, x: 80 });

  const tl = gsap.timeline();
  tl.to(cloud, { y: 0, opacity: 1, duration: 0.5 })
    .to(laptop, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.2)" }, "-=0.2")
    .to(arrow, { opacity: 1, duration: 0.3 })
    .to(files, {
      opacity: 1,
      y: 0,
      x: 0,
      stagger: 0.25,
      duration: 0.6,
      ease: "power2.out",
    });
};

/* ── 3. Branch ── */
animations.branch = function branchAnim() {
  const svg = document.querySelector("#viz-branch");
  const mainLine = svg.querySelector("#branch-main-line");
  const branchLine = svg.querySelector("#branch-feature-line");
  const commits = svg.querySelectorAll(".branch-commit");
  const label = svg.querySelector("#branch-label");

  gsap.killTweensOf([mainLine, branchLine, label, ...commits]);

  const mainLen = mainLine.getTotalLength();
  const branchLen = branchLine.getTotalLength();

  gsap.set(mainLine, { strokeDasharray: mainLen, strokeDashoffset: mainLen });
  gsap.set(branchLine, { strokeDasharray: branchLen, strokeDashoffset: branchLen });
  gsap.set(commits, { scale: 0, opacity: 0, transformOrigin: "center" });
  gsap.set(label, { opacity: 0, y: 5 });

  const tl = gsap.timeline();
  tl.to(mainLine, { strokeDashoffset: 0, duration: 1, ease: "none" })
    .to(commits[0], { scale: 1, opacity: 1, duration: 0.25 }, 0.2)
    .to(commits[1], { scale: 1, opacity: 1, duration: 0.25 }, 0.45)
    .to(commits[2], { scale: 1, opacity: 1, duration: 0.25 }, 0.7)
    .to(branchLine, { strokeDashoffset: 0, duration: 0.7, ease: "none" }, 0.55)
    .to(commits[3], { scale: 1, opacity: 1, duration: 0.25 }, 0.9)
    .to(commits[4], { scale: 1, opacity: 1, duration: 0.25 }, 1.15)
    .to(label, { opacity: 1, y: 0, duration: 0.4 }, 1.0);
};

/* ── 4. Commit ── */
animations.commit = function commitAnim() {
  const svg = document.querySelector("#viz-commit");
  const snapshot = svg.querySelector("#commit-snapshot");
  const flash = svg.querySelector("#commit-flash");
  const message = svg.querySelector("#commit-message");
  const hash = svg.querySelector("#commit-hash");
  const timeline = svg.querySelectorAll(".commit-history-dot");

  gsap.killTweensOf([snapshot, flash, message, hash, ...timeline]);

  gsap.set(snapshot, { scale: 0.6, opacity: 0, transformOrigin: "center" });
  gsap.set(flash, { opacity: 0, scale: 0.5, transformOrigin: "center" });
  gsap.set(message, { opacity: 0, x: -10 });
  gsap.set(hash, { opacity: 0 });
  gsap.set(timeline, { scale: 0, opacity: 0, transformOrigin: "center" });

  const tl = gsap.timeline();
  tl.to(snapshot, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.3)" })
    .to(flash, { opacity: 0.6, scale: 1.4, duration: 0.2 })
    .to(flash, { opacity: 0, scale: 2, duration: 0.4 })
    .to(message, { opacity: 1, x: 0, duration: 0.4 }, "-=0.3")
    .to(hash, { opacity: 1, duration: 0.3 }, "-=0.2")
    .to(timeline, { scale: 1, opacity: 1, duration: 0.3, stagger: 0.15 }, "-=0.1");
};

/* ── 5. Push / Pull ── */
animations.pushpull = function pushPullAnim() {
  const svg = document.querySelector("#viz-pushpull");
  const pushArrow = svg.querySelector("#pp-push");
  const pullArrow = svg.querySelector("#pp-pull");
  const pushDot = svg.querySelector("#pp-push-dot");
  const pullDot = svg.querySelector("#pp-pull-dot");
  const local = svg.querySelector("#pp-local");
  const remote = svg.querySelector("#pp-remote");

  gsap.killTweensOf([pushArrow, pullArrow, pushDot, pullDot, local, remote]);

  gsap.set(local, { opacity: 0, x: -20 });
  gsap.set(remote, { opacity: 0, x: 20 });
  gsap.set(pushDot, { opacity: 0, y: 0 });
  gsap.set(pullDot, { opacity: 0, y: 0 });
  gsap.set([pushArrow, pullArrow], { opacity: 0 });

  const tl = gsap.timeline();
  tl.to(local, { opacity: 1, x: 0, duration: 0.4 })
    .to(remote, { opacity: 1, x: 0, duration: 0.4 }, "-=0.3")
    .to(pushArrow, { opacity: 1, duration: 0.2 })
    .to(pushDot, { opacity: 1, duration: 0.1 })
    .to(pushDot, { y: -55, duration: 0.7, ease: "power1.inOut" })
    .to(pullArrow, { opacity: 1, duration: 0.2 })
    .to(pullDot, { opacity: 1, duration: 0.1 })
    .to(pullDot, { y: 55, duration: 0.7, ease: "power1.inOut" });
};

/* ── 6. Diff ── */
animations.diff = function diffAnim() {
  const svg = document.querySelector("#viz-diff");
  const left = svg.querySelectorAll(".diff-left-line");
  const right = svg.querySelectorAll(".diff-right-line");
  const removed = svg.querySelector("#diff-removed");
  const added = svg.querySelector("#diff-added");
  const divider = svg.querySelector("#diff-divider");

  gsap.killTweensOf([...left, ...right, removed, added, divider]);

  gsap.set(left, { opacity: 0, x: -15 });
  gsap.set(right, { opacity: 0, x: 15 });
  gsap.set(divider, { scaleY: 0, transformOrigin: "center" });
  gsap.set(removed, { opacity: 0, width: 0 });
  gsap.set(added, { opacity: 0, width: 0 });

  const tl = gsap.timeline();
  tl.to(divider, { scaleY: 1, duration: 0.4 })
    .to(left, { opacity: 1, x: 0, stagger: 0.08, duration: 0.3 }, "-=0.2")
    .to(right, { opacity: 1, x: 0, stagger: 0.08, duration: 0.3 }, "-=0.5")
    .to(removed, { opacity: 1, width: 90, duration: 0.5, ease: "power2.out" }, 0.8)
    .to(added, { opacity: 1, width: 90, duration: 0.5, ease: "power2.out" }, 1.0);
};

/* ── 7. Merge ── */
animations.merge = function mergeAnim() {
  const svg = document.querySelector("#viz-merge");
  const mainLine = svg.querySelector("#merge-main");
  const featureLine = svg.querySelector("#merge-feature");
  const mergeDot = svg.querySelector("#merge-dot");
  const commits = svg.querySelectorAll(".merge-commit");

  gsap.killTweensOf([mainLine, featureLine, mergeDot, ...commits]);

  const mainLen = mainLine.getTotalLength();
  const featLen = featureLine.getTotalLength();

  gsap.set(mainLine, { strokeDasharray: mainLen, strokeDashoffset: mainLen });
  gsap.set(featureLine, { strokeDasharray: featLen, strokeDashoffset: featLen });
  gsap.set(commits, { scale: 0, opacity: 0, transformOrigin: "center" });
  gsap.set(mergeDot, { scale: 0, opacity: 0, transformOrigin: "center" });

  const tl = gsap.timeline();
  tl.to(mainLine, { strokeDashoffset: 0, duration: 0.8, ease: "none" })
    .to(featureLine, { strokeDashoffset: 0, duration: 0.6, ease: "none" }, 0.3)
    .to(commits, { scale: 1, opacity: 1, stagger: 0.12, duration: 0.25 }, 0.2)
    .to(mergeDot, { scale: 1.3, opacity: 1, duration: 0.4, ease: "back.out(2)" }, 1.0)
    .to(mergeDot, { scale: 1, duration: 0.2 });
};

/* ── 8. Rebase ── */
animations.rebase = function rebaseAnim() {
  const svg = document.querySelector("#viz-rebase");
  const mainLine = svg.querySelector("#rebase-main");
  const oldBranch = svg.querySelector("#rebase-old");
  const newBranch = svg.querySelector("#rebase-new");
  const mainCommits = svg.querySelectorAll(".rebase-main-commit");
  const movingA = svg.querySelector("#rebase-move-a");
  const movingB = svg.querySelector("#rebase-move-b");

  gsap.killTweensOf([mainLine, oldBranch, newBranch, ...mainCommits, movingA, movingB]);

  const mainLen = mainLine.getTotalLength();
  gsap.set(mainLine, { strokeDasharray: mainLen, strokeDashoffset: mainLen });
  gsap.set(oldBranch, { opacity: 1 });
  gsap.set(newBranch, { opacity: 0 });
  gsap.set(mainCommits, { opacity: 0, scale: 0, transformOrigin: "center" });
  gsap.set(movingA, { opacity: 0, scale: 0, attr: { cx: 200, cy: 90 }, transformOrigin: "center" });
  gsap.set(movingB, { opacity: 0, scale: 0, attr: { cx: 260, cy: 90 }, transformOrigin: "center" });

  const tl = gsap.timeline();
  tl.to(mainLine, { strokeDashoffset: 0, duration: 0.7, ease: "none" })
    .to(mainCommits, { scale: 1, opacity: 1, stagger: 0.15, duration: 0.2 }, 0.25)
    .to(movingA, { scale: 1, opacity: 1, duration: 0.25 }, 0.75)
    .to(movingB, { scale: 1, opacity: 1, duration: 0.25 }, 0.9)
    .to(oldBranch, { opacity: 0.15, duration: 0.35 }, 1.05)
    .to(newBranch, { opacity: 1, duration: 0.35 }, 1.05)
    .to(movingA, { attr: { cx: 260, cy: 110 }, duration: 0.55, ease: "power2.inOut" }, 1.1)
    .to(movingB, { attr: { cx: 320, cy: 80 }, duration: 0.55, ease: "power2.inOut" }, 1.25);
};

/* ── 9. Merge Conflict ── */
animations.conflict = function conflictAnim() {
  const svg = document.querySelector("#viz-conflict");
  const leftChange = svg.querySelector("#conflict-left");
  const rightChange = svg.querySelector("#conflict-right");
  const markers = svg.querySelector("#conflict-markers");
  const pulse = svg.querySelector("#conflict-pulse");

  gsap.killTweensOf([leftChange, rightChange, markers, pulse]);

  gsap.set(leftChange, { x: -30, opacity: 0 });
  gsap.set(rightChange, { x: 30, opacity: 0 });
  gsap.set(markers, { opacity: 0 });
  gsap.set(pulse, { scale: 0.8, opacity: 0, transformOrigin: "center" });

  const tl = gsap.timeline();
  tl.to(leftChange, { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" })
    .to(rightChange, { x: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.3")
    .to(pulse, { scale: 1, opacity: 0.5, duration: 0.3 })
    .to(pulse, { scale: 1.15, opacity: 0, duration: 0.5, repeat: 2 })
    .to(markers, { opacity: 1, duration: 0.4 }, "-=0.8");
};

/* ── 10. Pull Request ── */
animations.pullrequest = function pullRequestAnim() {
  const svg = document.querySelector("#viz-pr");
  const branch = svg.querySelector("#pr-branch");
  const arrow = svg.querySelector("#pr-arrow");
  const main = svg.querySelector("#pr-main");
  const review = svg.querySelector("#pr-review");
  const check = svg.querySelector("#pr-check");
  const mergeBtn = svg.querySelector("#pr-merge-btn");

  gsap.killTweensOf([branch, arrow, main, review, check, mergeBtn]);

  gsap.set(branch, { opacity: 0, x: -20 });
  gsap.set(main, { opacity: 0 });
  gsap.set(arrow, { strokeDashoffset: 60, opacity: 0 });
  gsap.set(review, { opacity: 0, y: 10 });
  gsap.set(check, { scale: 0, opacity: 0, transformOrigin: "center" });
  gsap.set(mergeBtn, { opacity: 0, scale: 0.8, transformOrigin: "center" });

  const tl = gsap.timeline();
  tl.to(branch, { opacity: 1, x: 0, duration: 0.4 })
    .to(main, { opacity: 1, duration: 0.3 }, "-=0.2")
    .to(arrow, { strokeDashoffset: 0, opacity: 1, duration: 0.5 })
    .to(review, { opacity: 1, y: 0, duration: 0.4 })
    .to(check, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)" })
    .to(mergeBtn, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.5)" });
};

/* ── 11. Issue ── */
animations.issue = function issueAnim() {
  const svg = document.querySelector("#viz-issue");
  const ticket = svg.querySelector("#issue-ticket");
  const badge = svg.querySelector("#issue-badge");
  const lines = svg.querySelectorAll(".issue-line");
  const assignee = svg.querySelector("#issue-assignee");
  const status = svg.querySelector("#issue-status");

  gsap.killTweensOf([ticket, badge, ...lines, assignee, status]);

  gsap.set(ticket, { y: 20, opacity: 0 });
  gsap.set(badge, { scale: 0, transformOrigin: "center" });
  gsap.set(lines, { scaleX: 0, transformOrigin: "left center" });
  gsap.set(assignee, { opacity: 0, x: -10 });
  gsap.set(status, { opacity: 0, scale: 0.8, transformOrigin: "center" });

  const tl = gsap.timeline();
  tl.to(ticket, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" })
    .to(badge, { scale: 1, duration: 0.35, ease: "back.out(2)" }, "-=0.2")
    .to(lines, { scaleX: 1, stagger: 0.1, duration: 0.35 }, "-=0.1")
    .to(assignee, { opacity: 1, x: 0, duration: 0.35 })
    .to(status, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.5)" });
};
