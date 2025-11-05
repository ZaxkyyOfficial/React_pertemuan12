import React from "react";

function Kategori() {
  return (
    <div>
      <h1>Kategori</h1>
      {/* <!-- Button trigger modal --> */}
      <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
        Tambah Kategori
      </button>

      {/* <!-- Modal --> */}
      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">Tambah Kategori</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                  <form>
                    <div className="mb-3">
                      <label htmlFor="exampleInputText" className="form-label">Nama Kategori</label>
                      <input type="text" className="form-control" id="exampleInputText" aria-describedby="Text" />
                      {/* <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div> */}
                    </div>
                  </form>
                </div>
              <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Kembali</button>
              <button type="button" className="btn btn-primary">Simpan Data</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Kategori;