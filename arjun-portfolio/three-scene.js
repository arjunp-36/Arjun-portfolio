// ============================================================
//  three-scene.js  –  Three.js 3D hero background
//  Loads only if WebGL is available. Falls back silently.
// ============================================================

(function () {
  'use strict';

  function initThreeScene() {
    var canvas = document.getElementById('three-canvas');
    if (!canvas) return;

    // Check WebGL support
    try {
      var testCtx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!testCtx) throw new Error('no webgl');
    } catch (e) {
      console.warn('WebGL not available – using CSS fallback');
      document.getElementById('css-shapes') && (document.getElementById('css-shapes').style.display = 'block');
      return;
    }

    // THREE must be on window (loaded via CDN)
    if (typeof THREE === 'undefined') {
      console.warn('THREE.js not loaded');
      return;
    }

    /* ── Renderer ── */
    var renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'default',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);

    /* ── Scene & Camera ── */
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 6);

    /* ── Lights ── */
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    var pLight1 = new THREE.PointLight(0x8B5CF6, 1.5);
    pLight1.position.set(-4, 2, 2);
    scene.add(pLight1);
    var pLight2 = new THREE.PointLight(0x22D3EE, 1.0);
    pLight2.position.set(4, -2, -2);
    scene.add(pLight2);
    var pLight3 = new THREE.PointLight(0xEC4899, 0.8);
    pLight3.position.set(0, -4, 4);
    scene.add(pLight3);

    /* ── Floating meshes ── */
    var COLORS = [0x8B5CF6, 0x3B82F6, 0x22D3EE, 0xEC4899, 0xFF6B6B, 0x34D399, 0xFACC15, 0xFF9F43];
    var objects = [];

    function makeMesh(geoFn, color, x, y, z) {
      var geo = geoFn();
      var mat = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.2,
        metalness: 0.6,
        transparent: true,
        opacity: 0.85,
      });
      var mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh._initY = y;
      mesh._phase = Math.random() * Math.PI * 2;
      mesh._speed = 0.5 + Math.random() * 0.8;
      mesh._amp   = 0.2 + Math.random() * 0.3;
      mesh._rot   = new THREE.Vector3(
        (Math.random() - .5) * .012,
        (Math.random() - .5) * .016,
        (Math.random() - .5) * .008
      );
      scene.add(mesh);
      objects.push(mesh);
      return mesh;
    }

    var spread = 4.5;
    var geos = [
      function(){ return new THREE.IcosahedronGeometry(.38, 0); },
      function(){ return new THREE.OctahedronGeometry(.38, 0); },
      function(){ return new THREE.TetrahedronGeometry(.38, 0); },
      function(){ return new THREE.BoxGeometry(.48, .48, .48); },
      function(){ return new THREE.TorusGeometry(.28, .1, 8, 20); },
    ];

    for (var i = 0; i < 9; i++) {
      makeMesh(
        geos[i % geos.length],
        COLORS[i % COLORS.length],
        (Math.random() - .5) * spread * 2,
        (Math.random() - .5) * spread,
        (Math.random() - .5) * 2
      );
    }

    /* ── Particle field ── */
    var pCount = window.innerWidth < 768 ? 60 : 140;
    var pGeo = new THREE.BufferGeometry();
    var pPos = new Float32Array(pCount * 3);
    var pCol = new Float32Array(pCount * 3);
    var palette = [
      new THREE.Color(0x8B5CF6), new THREE.Color(0x3B82F6),
      new THREE.Color(0x22D3EE), new THREE.Color(0xEC4899), new THREE.Color(0x34D399),
    ];
    for (var p = 0; p < pCount; p++) {
      pPos[p*3]   = (Math.random() - .5) * 12;
      pPos[p*3+1] = (Math.random() - .5) * 9;
      pPos[p*3+2] = (Math.random() - .5) * 5;
      var c = palette[Math.floor(Math.random() * palette.length)];
      pCol[p*3] = c.r; pCol[p*3+1] = c.g; pCol[p*3+2] = c.b;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color',    new THREE.BufferAttribute(pCol, 3));
    var pMat = new THREE.PointsMaterial({ size: .07, vertexColors: true, transparent: true, opacity: .8, sizeAttenuation: true });
    var points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    /* ── Mouse interaction ── */
    var mouse = { x: 0, y: 0 };
    var targetRot = { x: 0, y: 0 };
    var currentRot = { x: 0, y: 0 };
    var group = new THREE.Group();
    // Move everything into a group for mouse rotation
    objects.forEach(function(m){ group.add(m); });
    group.add(points);
    scene.add(group);

    document.addEventListener('mousemove', function(e) {
      mouse.x = (e.clientX / window.innerWidth)  * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }, { passive: true });

    /* ── Resize ── */
    window.addEventListener('resize', function() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    /* ── Animation loop ── */
    var clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      var t = clock.getElapsedTime();

      // Float objects
      objects.forEach(function(m) {
        m.position.y = m._initY + Math.sin(t * m._speed + m._phase) * m._amp;
        m.rotation.x += m._rot.x;
        m.rotation.y += m._rot.y;
        m.rotation.z += m._rot.z;
      });

      // Rotate particles slowly
      points.rotation.y = t * 0.04;

      // Mouse-responsive group rotation (smooth lerp)
      targetRot.y = mouse.x * 0.3;
      targetRot.x = -mouse.y * 0.2;
      currentRot.x += (targetRot.x - currentRot.x) * 0.03;
      currentRot.y += (targetRot.y - currentRot.y) * 0.03;
      group.rotation.x = currentRot.x;
      group.rotation.y = currentRot.y;

      renderer.render(scene, camera);
    }
    animate();

    // Hide CSS shapes since WebGL is working
    var cssShapes = document.getElementById('css-shapes');
    if (cssShapes) cssShapes.style.display = 'none';
  }

  // Run after DOM + CDN loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThreeScene);
  } else {
    // CDN might still be loading – wait a tick
    setTimeout(initThreeScene, 100);
  }
})();
