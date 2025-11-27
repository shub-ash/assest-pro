import { Form, Input, Select, Button, Space, Upload } from "antd";

import { UploadOutlined } from "@ant-design/icons";

const assetTypes = ["Owned", "Rental"];
const categories = ["Laptop", "Headphone", "Monitor", "Phone"];
const brands = ["Apple", "HP", "Logitech", "Samsung"];
const conditions = ["New", "Excellent", "Good", "Fair", "Needs Repair"];
const models = ["Pro", "Air", "G5", "Elite", "Z2"];
const processors = ["M1", "M2", "i5", "i7", "Ryzen 7"];
const rams = ["8GB", "16GB", "32GB"];
const storages = ["256GB", "512GB", "1TB"];

const costCenters = ["IT", "Finance", "HR", "Operations", "Sales"];
const assetStatuses = ["Active", "Inactive", "Under Repair", "Retired"];
const verifyOptions = ["Yes", "No"];

export function getAssetModalTabs(
  form: any,
  handleSubmit: any,
  handleModalClose: any,
  editingAsset: any
) {
  return [
    {
      key: "register",
      label: "Register New Asset",
      children: (
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="h-[600px] overflow-y-scroll"
        >
          <Form.Item
            name="name"
            label="Asset Name"
            rules={[{ required: true, message: "Please enter asset name" }]}
          >
            <Input placeholder="Enter Asset Name" />
          </Form.Item>
          <Form.Item
            name="asset_type"
            label="Asset Type"
            rules={[{ required: true }]}
          >
            <Select placeholder="Select Asset Type">
              {assetTypes.map((t) => (
                <Select.Option key={t} value={t}>
                  {t}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="category"
            label="Category"
            rules={[{ required: true }]}
          >
            <Select placeholder="Select Category">
              {categories.map((c) => (
                <Select.Option key={c} value={c}>
                  {c}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="brand" label="Brand" rules={[{ required: true }]}>
            <Select placeholder="Select Brand">
              {brands.map((b) => (
                <Select.Option key={b} value={b}>
                  {b}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="model" label="Model">
            <Select placeholder="Select Model">
              {models.map((m) => (
                <Select.Option key={m} value={m}>
                  {m}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="processor" label="Processor">
            <Select placeholder="Select Processor">
              {processors.map((p) => (
                <Select.Option key={p} value={p}>
                  {p}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="ram" label="RAM">
            <Select placeholder="Select RAM">
              {rams.map((r) => (
                <Select.Option key={r} value={r}>
                  {r}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="storage" label="Storage">
            <Select placeholder="Select Storage">
              {storages.map((s) => (
                <Select.Option key={s} value={s}>
                  {s}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="serial_number"
            label="Serial Number"
            rules={[{ required: true }]}
          >
            <Input placeholder="Enter Serial Number" />
          </Form.Item>
          <Form.Item name="charger_number" label="Charger Number">
            <Input placeholder="Enter Charger Number" />
          </Form.Item>
          <Form.Item
            name="condition"
            label="Asset Condition"
            rules={[{ required: true }]}
          >
            <Select placeholder="Select Condition">
              {conditions.map((c) => (
                <Select.Option key={c} value={c}>
                  {c}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item style={{ marginTop: 24 }}>
            <Space style={{ justifyContent: "flex-end", width: "100%" }}>
              <Button onClick={handleModalClose}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                {editingAsset ? "Update" : "Save"}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: "additional",
      label: "Additional & Reporting fields",
      children: (
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="h-[600px] overflow-y-scroll"
        >
          <Form.Item name="asset_image" label="Asset Image">
            <Upload
              name="file"
              listType="picture-card"
              showUploadList={false}
              beforeUpload={() => false} // Disable actual upload for demo
            >
              <div>
                <UploadOutlined style={{ fontSize: 32, marginBottom: 8 }} />
                <div>
                  Drag and drop files or{" "}
                  <span style={{ color: "#7c3aed" }}>Browse</span>
                </div>
              </div>
            </Upload>
          </Form.Item>
          <Form.Item name="remarks" label="Remarks">
            <Input.TextArea rows={3} placeholder="Add any free-form comments" />
          </Form.Item>
          <Space style={{ width: "100%" }} size="large">
            <Form.Item name="replacement_cycle" label="Replacement Cycle">
              <Input placeholder="Enter replacement cycle" addonAfter="years" />
            </Form.Item>
            <Form.Item name="depreciation_rate" label="Depreciation Rate">
              <Input placeholder="Enter Depreciation Rate" addonAfter="%" />
            </Form.Item>
          </Space>
          <Form.Item
            name="cost_center"
            label="Cost Center"
            rules={[{ required: true }]}
          >
            <Select placeholder="Select by Department">
              {costCenters.map((item) => (
                <Select.Option key={item} value={item}>
                  {item}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="asset_status"
            label="Asset status"
            rules={[{ required: true }]}
          >
            <Select placeholder="Select Asset Status">
              {assetStatuses.map((item) => (
                <Select.Option key={item} value={item}>
                  {item}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="verify_asset"
            label="Verify Asset"
            rules={[{ required: true }]}
          >
            <Select placeholder="Select Verify asset">
              {verifyOptions.map((item) => (
                <Select.Option key={item} value={item}>
                  {item}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item style={{ marginTop: 24 }}>
            <Space style={{ justifyContent: "flex-end", width: "100%" }}>
              <Button onClick={handleModalClose}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Save
              </Button>
            </Space>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: "history",
      label: "Assets History",
      children: (
        <div>
          <p style={{ color: "#999" }}>Assets history will be shown here.</p>
          <Form className="h-[600px] overflow-y-scroll"></Form>
        </div>
      ),
    },
  ];
}
