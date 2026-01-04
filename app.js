let metas = JSON.parse(localStorage.getItem("metas")) || {
      diarias: [],
        semanais: []
        };

        function showTab(tab) {
          const content = document.getElementById("content");

            if (tab === "diario") {
                content.innerHTML = `
                      <h2>Diário</h2>
                            <textarea rows="10" placeholder="Escreva seu dia..."></textarea>
                                `;
                                    return;
                                      }

                                        content.innerHTML = `
                                            <h2>Metas ${tab}</h2>
                                                <input id="novaMeta" placeholder="Nova meta">
                                                    <button onclick="addMeta('${tab}')">Adicionar</button>
                                                        <ul>
                                                              ${metas[tab].map((m, i) => `
                                                                      <li>
                                                                                ${m}
                                                                                          <button onclick="removeMeta('${tab}', ${i})">✔</button>
                                                                                                  </li>
                                                                                                        `).join("")}
                                                                                                            </ul>
                                                                                                              `;
                                                                                                              }

                                                                                                              function addMeta(tab) {
                                                                                                                const input = document.getElementById("novaMeta");
                                                                                                                  if (!input.value) return;
                                                                                                                    metas[tab].push(input.value);
                                                                                                                      input.value = "";
                                                                                                                        save();
                                                                                                                          showTab(tab);
                                                                                                                          }

                                                                                                                          function removeMeta(tab, index) {
                                                                                                                            metas[tab].splice(index, 1);
                                                                                                                              save();
                                                                                                                                showTab(tab);
                                                                                                                                }

                                                                                                                                function save() {
                                                                                                                                  localStorage.setItem("metas", JSON.stringify(metas));
                                                                                                                                  }

                                                                                                                                  showTab("diarias");

                                                                                                                                  if ("serviceWorker" in navigator) {
                                                                                                                                    navigator.serviceWorker.register("service-worker.js");
                                                                                                                                    }
}