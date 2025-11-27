import { useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Space,
  Row,
  Col,
  Upload,
  InputNumber,
  DatePicker,
  Divider,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
} from "@ant-design/icons";

const services = ["IT Services", "Supplies", "Maintenance", "Consulting"];
const vendorTypes = ["Manufacturer", "Distributor", "Wholesaler", "Retailer"];
const vendorCategories = ["Hardware", "Software", "Office", "Other"];
const paymentMethods = ["Bank Transfer", "Cheque", "Credit Card"];
const currencies = ["USD", "EUR", "INR"];
const creditLevels = ["A", "B", "C"];
const statusOptions = ["Active", "Inactive"];
const costCenters = ["IT", "Finance", "HR", "Ops"];

export default function VendorsPage() {
  const [vendors, setVendors] = useState<any[]>([
    {
      id: 1,
      name: "ABC Supplies",
      contact: "abc@supply.com",
      service: "Supplies",
      status: "Active",
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();
  const columns = [
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Contact", dataIndex: "contact", key: "contact" },
    { title: "Service", dataIndex: "service", key: "service" },
    { title: "Status", dataIndex: "status", key: "status" },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: any) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              setEditing(record);
              form.setFieldsValue(record);
              setIsModalOpen(true);
            }}
          />
          <Button
            type="link"
            icon={<DeleteOutlined />}
            onClick={() =>
              setVendors((prev) => prev.filter((c) => c.id !== record.id))
            }
          />
        </Space>
      ),
    },
  ];
  const handleSubmit = (values: any) => {
    if (editing)
      setVendors((prev) =>
        prev.map((v) => (v.id === editing.id ? { ...editing, ...values } : v))
      );
    else setVendors((prev) => [{ ...values, id: Date.now() }, ...prev]);
    setIsModalOpen(false);
    form.resetFields();
    setEditing(null);
  };
  return (
    <div>
      <div
        style={{
          marginBottom: 16,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Vendors</h2>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Add Vendor
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={vendors}
        rowKey="id"
        style={{ marginTop: 16 }}
      />
      <Modal
        title={editing ? "Edit Vendor" : "Add Vendor"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
          setEditing(null);
        }}
        footer={null}
        width={700}
        bodyStyle={{ background: "#fafbfc" }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="h-[600px] overflow-y-scroll overflow-x-hidden"
        >
          {/* --- Basic Information --- */}
          <Divider orientation="left" style={{ color: "#888" }}>
            Basic Information
          </Divider>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="Vendor Name"
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="vendor_type" label="Vendor Type">
                <Select placeholder="Select">
                  {vendorTypes.map((s) => (
                    <Select.Option key={s} value={s}>
                      {s}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="company" label="Vendor Company Name">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="vendor_category" label="Vendor Category">
                <Select placeholder="Select">
                  {vendorCategories.map((s) => (
                    <Select.Option key={s} value={s}>
                      {s}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="gst" label="GST / Tax Number">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="contact_person" label="Primary Contact Person">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          {/* --- Contact Information --- */}
          <Divider orientation="left" style={{ color: "#888" }}>
            Contact Information
          </Divider>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="primary_phone" label="Primary Phone">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="primary_email" label="Primary Email">
                <Input type="email" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="secondary_phone" label="Secondary Phone">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="secondary_email" label="Secondary Email">
                <Input type="email" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="website" label="Vendor Website">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="address" label="Address">
                <Input.TextArea placeholder="Enter full address..." rows={2} />
              </Form.Item>
            </Col>
          </Row>
          {/* --- Onboarding & Terms --- */}
          <Divider orientation="left" style={{ color: "#888" }}>
            Onboarding & Terms
          </Divider>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="onboarding_date" label="Onboarding Date">
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="requested_service" label="Requested Service">
                <Select>
                  {services.map((s) => (
                    <Select.Option key={s} value={s}>
                      {s}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="payment_method" label="Payment Method">
                <Select>
                  {paymentMethods.map((p) => (
                    <Select.Option key={p} value={p}>
                      {p}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="currency" label="Currency">
                <Select>
                  {currencies.map((c) => (
                    <Select.Option key={c} value={c}>
                      {c}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="credit_level" label="Credit Level">
                <Select>
                  {creditLevels.map((c) => (
                    <Select.Option key={c} value={c}>
                      {c}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="credit_limit" label="Credit Limit">
                <InputNumber min={0} style={{ width: "100%" }} prefix="$" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="notes" label="Notes">
                <Input.TextArea
                  placeholder="Any additional remarks or comment about the vendor"
                  rows={2}
                />
              </Form.Item>
            </Col>
          </Row>
          {/* --- Upload --- */}
          <Divider orientation="left" style={{ color: "#888" }}>
            Attachments
          </Divider>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="attachments">
                <Upload beforeUpload={() => false}>
                  <Button icon={<UploadOutlined />}>Click or Drag files</Button>
                </Upload>
              </Form.Item>
            </Col>
          </Row>
          {/* --- Auto-Calculated Fields --- */}
          <Divider orientation="left" style={{ color: "#888" }}>
            Auto-Calculated Fields (Demo)
          </Divider>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="total_assets" label="Total Assets">
                <Input disabled placeholder="Auto-calculated" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="social_credit_value" label="Social Credit Value">
                <Input disabled placeholder="Auto-calculated" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="outstanding_balance" label="Outstanding Balance">
                <Input disabled placeholder="Auto-calculated" />
              </Form.Item>
            </Col>
          </Row>
          {/* --- Bank Details --- */}
          <Divider orientation="left" style={{ color: "#888" }}>
            Bank Details
          </Divider>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="account_number" label="Account Number">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="ifsc" label="IFSC Code">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="bank_name" label="Bank Name">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="branch" label="Branch Name">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="city" label="City">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="branch_ifsc" label="Branch IFSC">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="upi_id" label="UPI ID">
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="pan" label="PAN Number">
                <Input />
              </Form.Item>
            </Col>
          </Row>
          {/* --- Cost Center & Status --- */}
          <Divider orientation="left" style={{ color: "#888" }}>
            Extra
          </Divider>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="cost_center" label="Cost Center">
                <Select placeholder="Select Cost Center">
                  {costCenters.map((c) => (
                    <Select.Option key={c} value={c}>
                      {c}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true }]}
              >
                <Select>
                  {statusOptions.map((s) => (
                    <Select.Option key={s} value={s}>
                      {s}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          {/* --- Submit button --- */}
          <Form.Item>
            <Space style={{ justifyContent: "flex-end", width: "100%" }}>
              <Button
                onClick={() => {
                  setIsModalOpen(false);
                  form.resetFields();
                  setEditing(null);
                }}
              >
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                {editing ? "Update" : "Add"}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
