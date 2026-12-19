import uploader from "../utils/uploader.js";

export default {
  async single(req, res) {
    if (!req.file) {
      return res.status(400).json({
        data: null,
        message: "File is not exist.",
      });
    }

    try {
        const result = await uploader.uploadSingle(req.file);

        res.status(200).json({
            data: result,
            message: 'Success upload a file.'
        })
    } catch {
        res.status(500).json({
            data: null,
            message: 'Failed upload a file.'
        })
    }
  },
  async multiple (req, res){
    if (!req.files || req.files.length == 0) {
      return res.status(400).json({
        data: null,
        message: "Files are not exist.",
      });
    }

    try {
        const result = await uploader.uploadMultiple(req.files);

        res.status(200).json({
            data: result,
            message: 'Success upload files.'
        })
    } catch {
        res.status(500).json({
            data: null,
            message: 'Failed upload files.'
        })
    }
  },   
  async remove(req, res) {
    try{
        const { fileUrl } = req.body;

        const result = await uploader.remove(fileUrl);

        res.status(200).json({
            data: result,
            message: 'Success remove file.'
        })
    }catch{
        res.status(500).json({
            data: null,
            message: 'Failed remove file.'
        })
    }
  }
};
