module.exports = {
    files: "docs/*",
    from: /(api-[\w-.]+).md/g,
    to: "$1"
}